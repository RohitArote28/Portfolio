import os
import re

replacements = {
    # Text Hex Grays & Creams
    r'text-\[\#(cccccc|c4c4c8|c8ba9d|8f82be|71717a|8e8e93)\]': 'text-content-secondary',
    r'text-\[\#(a1a1aa|52525b|f4f4f5|d1d1d6)\]': 'text-content-secondary',
    r'md:text-\[\#cccccc\]': 'md:text-content-secondary',
    
    # Background Hexes
    r'bg-\[\#(121212|0f0f12)\]': 'bg-background-elevated',
    # Wait, in FlowpayDashboardPage.jsx 'bg-[#121212]' is used to wrap the mockup.
    # It needs to look good in Light mode too.
    
    # Text-gray tailwind classes without custom properties
    r'text-gray-400': 'text-content-secondary',
    r'text-gray-500': 'text-content-muted',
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
