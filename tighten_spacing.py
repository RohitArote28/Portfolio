import os
import re

def main():
    dirs = ['./src/components/case-studies', './src/pages/CaseStudy']
    
    # We want to find the header blocks we previously modified, and reduce their inner spacing.
    # Currently looks like:
    # <div className="h-[1px] w-full bg-content-primary/20 mb-5" />
    # <h2 className="... mb-5">
    
    for dir in dirs:
        for root, _, files in os.walk(dir):
            for file in files:
                if not file.endswith('.jsx'):
                    continue
                filepath = os.path.join(root, file)
                
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # regex to find the header lines:
                # <div className="h-[1px] w-full bg-content-primary/20 mb-5" />
                # <h2 className="... mb-5">...</h2>
                # <div className="h-[1px] w-full bg-content-primary/20" />
                
                pattern = re.compile(r'(<div\s+className="h-\[1px\]\s+w-full\s+bg-content-primary/20)\s+mb-5("\s*/>\s*<[hH]2\s+className="[^"]*)\s+mb-5("\s*>)')
                
                new_content = pattern.sub(lambda m: m.group(1) + ' mb-3' + m.group(2) + ' mb-3' + m.group(3), content)
                
                if new_content != content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated header spacing in {filepath}")

if __name__ == '__main__':
    main()
