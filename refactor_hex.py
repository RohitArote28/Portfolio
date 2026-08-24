import os
import re

replacements = {
    # Backgrounds
    r'bg-\[\#17150F\]': 'bg-background-default',
    r'bg-\[\#1f1d17\]': 'bg-background-surface',
    r'bg-\[\#27251f\]': 'bg-background-elevated',
    r'bg-\[\#2f2d27\]': 'bg-background-border',
    r'bg-\[\#e3dac9\]': 'bg-accent-primary',
    r'bg-\[\#c8ba9d\]': 'bg-accent-dim',
    r'bg-black': 'bg-background-default',
    r'bg-\[\#000\]': 'bg-background-default',
    r'bg-\[\#000000\]': 'bg-background-default',
    r'bg-\[\#050505\]': 'bg-background-default',
    r'bg-\[\#0a0a0a\]': 'bg-background-surface',
    r'bg-\[\#121214\]': 'bg-background-surface',
    r'bg-\[\#111\]': 'bg-background-surface',
    r'bg-\[\#141414\]': 'bg-background-surface',
    r'bg-\[\#0e0e11\]': 'bg-background-surface',
    
    # Borders
    r'border-\[\#17150F\]': 'border-background-default',
    r'border-\[\#1f1d17\]': 'border-background-surface',
    r'border-\[\#27251f\]': 'border-background-elevated',
    r'border-\[\#2f2d27\]': 'border-background-border',
    r'border-\[\#e3dac9\]': 'border-accent-primary',
    r'border-\[\#3f3f46\]': 'border-content-subtle',
    r'border-white/5': 'border-background-border',
    r'border-white/10': 'border-background-border',
    r'border-white/20': 'border-background-border',
    
    # Text
    r'text-\[\#ffffff\]': 'text-content-primary',
    r'text-\[\#a1a1aa\]': 'text-content-secondary',
    r'text-\[\#52525b\]': 'text-content-muted',
    r'text-\[\#3f3f46\]': 'text-content-subtle',
    r'text-\[\#e3dac9\]': 'text-accent-primary',
    r'text-\[\#17150F\]': 'text-background-default',
    r'text-white': 'text-content-primary',
    r'text-gray-400': 'text-content-secondary',
    r'text-gray-300': 'text-content-secondary',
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
