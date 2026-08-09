const fs = require('fs');
const files = [
    'src/pages/CaseStudy/FlowpayDashboardPage.jsx',
    'src/components/case-studies/flowpay/FlowpayGoalsSection.jsx',
    'src/components/case-studies/flowpay/FlowpayDefineSection.jsx',
    'src/components/case-studies/flowpay/FlowpayDesignSection.jsx',
    'src/components/case-studies/flowpay/FlowpayFinalSection.jsx',
    'src/components/case-studies/flowpay/FlowpaySuccessSection.jsx',
    'src/components/case-studies/flowpay/FlowpayNextStepsSection.jsx'
];
files.forEach(f => {
    let c = fs.readFileSync(f, 'utf8');
    let newC = c.replace(/(leading-\[1\.24\] tracking-\[-0\.374px\]) leading-\[1\.24\] tracking-\[-0\.374px\]/g, '$1');
    if (c !== newC) {
        fs.writeFileSync(f, newC);
        console.log('Fixed duplicate in ' + f);
    }
});
