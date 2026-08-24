import os
import re

def main():
    dirs = ['./src/components/case-studies', './src/pages/CaseStudy']
    
    # We want to replace standard header structures:
    # <div className="mb-12...">
    #   <div className="h-[1px] w-full bg-content-primary/10 mb-5" />
    
    # We will specifically hunt for `h-[1px] w-full bg-content-primary/10` and increment opacity
    # BUT we also want to standardize their parent wrapper to `<div className="mb-12 w-full max-w-[1000px] mx-auto">`
    
    for dir in dirs:
        for root, _, files in os.walk(dir):
            for file in files:
                if not file.endswith('.jsx'):
                    continue
                filepath = os.path.join(root, file)
                
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                # First, ensure opacity is updated on all these lines
                new_content = content.replace('bg-content-primary/10', 'bg-content-primary/20')
                
                # Now, find the div that immediately wraps these lines.
                # Usually it looks like:
                # <div className="mb-12">
                # <div className="mb-12 max-w-5xl mx-auto">
                # We can use regex to find <div className="mb-12 [anything]"> right before <div className="h-[1px] w-full bg-content-primary/20
                
                pattern = re.compile(r'<div\s+className="mb-12[^"]*"\s*>\s*<div\s+className="h-\[1px\][^>]*>', re.MULTILINE)
                
                def replacer(match):
                    original = match.group(0)
                    # We just modify the first div tag in the match
                    # The match looks like: <div className="mb-12 ...">\n  <div className="h-[1px]..."
                    # We can reliably do this:
                    lines = original.split('>', 1)
                    first_div = lines[0]
                    rest = '>' + lines[1]
                    
                    # Replace whatever className was there with our standardized one
                    new_first_div = re.sub(r'className="mb-12[^"]*"', 'className="mb-12 w-full max-w-[1000px] mx-auto"', first_div)
                    
                    return new_first_div + rest
                
                
                new_content = pattern.sub(replacer, new_content)
                
                # In YoutubeReimaginedPage, there are some mb-12 that don't have max-w-[1000p] ? Let's check
                if new_content != content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated: {filepath}")

if __name__ == '__main__':
    main()
