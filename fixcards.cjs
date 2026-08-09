const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function (file) {
        file = path.join(dir, file);
        if (fs.statSync(file).isDirectory()) results = results.concat(walk(file));
        else if (file.endsWith('.jsx')) results.push(file);
    });
    return results;
}

const files = [...walk('src/pages/CaseStudy'), ...walk('src/components/case-studies')];

const targets = [
    '#313038',
    '#0f0f12',
    '#121214',
    '#111113',
    '#151515',
    '#0b1021',
    '#0a0b10',
    '#1a1a1c',
    '#161822',
    '#141416',
    '#0f1016',
    '#1c1c1f',
    '#18181b'
];

let changedFiles = 0;

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    let original = content;

    targets.forEach(t => {
        // Find bg-[<color>]
        let regex = new RegExp(`bg-\\[${t}\\]`, 'g');
        content = content.replace(regex, 'bg-white/[0.02]');
    });

    // Make sure all these new bg-white/[0.02] have border and border-white/5
    content = content.replace(/className="([^"]*bg-white\/\[0\.02\][^"]*)"/g, (match, classes) => {
        if (!classes.includes('border ')) {
            return 'className="' + classes + ' border border-white/5"';
        }
        return match;
    });

    if (content !== original) {
        fs.writeFileSync(f, content, 'utf8');
        changedFiles++;
    }
});

console.log('Modified ' + changedFiles + ' files.');
