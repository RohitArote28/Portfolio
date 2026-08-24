import os
import re

replacements = {
    # Fix dark gradient pills to dynamically switch to a light gradient in light mode
    r'bg-gradient-to-b from-\[\#3a3a3e\] to-\[\#2c2c30\]': r'bg-gradient-to-b from-black/[0.04] to-black/[0.01] dark:from-[#3a3a3e] dark:to-[#2c2c30]',
    r'bg-gradient-to-b from-\[\#2a2a2c\] to-\[\#1c1c1e\]': r'bg-gradient-to-b from-black/[0.04] to-black/[0.01] dark:from-[#2a2a2c] dark:to-[#1c1c1e]',
    
    # Fix the #e5e5ea text color which was invisible on light backgrounds or inside dynamic pills
    r'text-\[\#e5e5ea\]': r'text-content-primary/90 dark:text-[#e5e5ea]',
    
    # In DefineSection.jsx, User Journey creates a permanent blue box `bg-[#296D8E]`
    # It must have permanently light text and arrows regardless of the theme.
    r'text-content-primary text-\[15px\] font-medium': r'text-white/95 text-[15px] font-medium',
    r'text-\[\#ff2a2a\]': r'text-white/80',
    
    # Fix text-[#68dede] (cyan) highlighting in Light mode (cyan on white is illegible)
    r'text-\[\#68dede\]': r'text-content-primary font-bold dark:font-semibold dark:text-[#68dede]',
    
    # Problem/Solution specific text colors
    r'text-cyan-400': 'text-[#065f46] dark:text-cyan-400',
    r'text-green-400': 'text-[#065f46] dark:text-green-400',
    r'text-pink-400': 'text-[#9d174d] dark:text-pink-400',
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
