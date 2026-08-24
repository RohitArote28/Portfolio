import os
import re

replacements = {
    # Replace shadow-[0_20px_50px_rgba(0,0,0,0.5)] with dark/light variants
    r'shadow-\[0_20px_50px_rgba\(0,0,0,0\.5\)\]': r'shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]',
    r'shadow-\[0_4px_24px_rgba\(0,0,0,0\.2\)\]': r'shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]',
    r'shadow-\[3px_5px_30px_rgba\(0,0,0,0\.22\)\]': r'shadow-[3px_5px_30px_rgba(0,0,0,0.08)] dark:shadow-[3px_5px_30px_rgba(0,0,0,0.22)]',
    r'shadow-\[0_20px_50px_rgba\(0,0,0,0\.4\)\]': r'shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]',
    
    # Fix instances where "dark:" was stacked redundantly if script runs twice
    r'dark:dark:': 'dark:',
    
    # Text light gray colors explicitly asked by user
    r'text-\[\#a1a1aa\]': 'text-content-secondary',
    r'text-\[\#52525b\]': 'text-content-muted',
    
    # Fix the missing hover colors in Card boxes
    r'bg-content-primary/\[0\.02\]': 'bg-black/[0.04] dark:bg-white/[0.02]',
    
    # Fix explicit dark theme hex string for focus rings
    r'focus-visible:ring-offset-\[\#0a0a0a\]': 'focus-visible:ring-offset-background-default',
    r'focus-visible:ring-offset-\[\#050508\]': 'focus-visible:ring-offset-background-default',
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content
    for pattern, replacement in replacements.items():
        new_content = re.sub(pattern, replacement, new_content, flags=re.IGNORECASE)
    
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated: {filepath}")

def main():
    root_dir = './src'
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if file.endswith(('.jsx', '.js', '.tsx', '.ts')):
                filepath = os.path.join(subdir, file)
                process_file(filepath)

if __name__ == "__main__":
    main()
