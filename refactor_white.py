import os
import re

replacements = {
    # Text Opacities
    r'\btext-white/(\[?[0-9\.]+\]?|[0-9]+)': r'text-content-primary/\1',
    r'\btext-white\b': 'text-content-primary',
    
    # Text Hex
    r'text-\[\#f4f4f5\]': 'text-content-primary',
    r'text-\[\#[a-fA-F0-9]{6}\]/(\[?[0-9\.]+\]?|[0-9]+)': r'text-content-primary/\1',
    r'text-\[\#d1d1d6\]': 'text-content-secondary',
    r'text-gray-[34]00': 'text-content-secondary',
    r'text-gray-[56]00': 'text-content-muted',
    
    # Background Opacities
    r'\bbg-white/(\[?[0-9\.]+\]?|[0-9]+)': r'bg-content-primary/\1',
    # Note: \bbg-white\b is avoided generally, but let's replace exact matches if not in custom config
    # Wait, some hover:bg-white is used
    r'\bbg-white\b': 'bg-content-primary',
    
    # Hexes missed previously
    r'bg-\[\#[01]b0b0d\]': 'bg-background-elevated',
    r'bg-\[\#111114\]': 'bg-background-surface',
    r'bg-\[\#0a0a0a\]': 'bg-background-surface',
    
    # Border Opacities
    r'\bborder-white/(\[?[0-9\.]+\]?|[0-9]+)': r'border-content-primary/\1',
    
    # Ring Opacities
    r'\bring-white/(\[?[0-9\.]+\]?|[0-9]+)': r'ring-content-primary/\1',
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
