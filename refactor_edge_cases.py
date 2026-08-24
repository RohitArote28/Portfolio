import os
import re

replacements = {
    # Fix dark text on blue backgrounds in Synapse ProblemSolution.jsx App Flowchart
    r'text-content-primary/50 text-xs': r'text-[#94a3b8] text-xs',  # slate-400 instead of content-primary so it's always light
    r'bg-\[\#203a60\] border border-blue-400 text-content-primary': r'bg-[#203a60] border border-blue-400 text-white',
    
    # Fix dark text on blue circle in CareplusDefineSection.jsx
    r'bg-\[\#0c66e4\] flex items-center justify-center text-content-primary': r'bg-[#0c66e4] flex items-center justify-center text-white',
    
    # Fix missing cyan-400 handling in ProblemSolution.jsx if I missed it
    r'text-cyan-400 font-medium': r'text-[#0284c7] dark:text-cyan-400 font-medium',
    r'text-green-400 font-medium': r'text-[#059669] dark:text-green-400 font-medium',
    
    # Double check DefineSection.jsx for #9A82D6 (purple) that might need tweaking against light backgrounds
    # Actually #9A82D6 is dark enough for light mode, but let's make it #7e22ce in light mode for better contrast
    r'text-\[\#9A82D6\]': r'text-[#7e22ce] dark:text-[#9A82D6]',
    r'text-\[\#e5e5ea\]': r'text-content-primary/90 dark:text-[#e5e5ea]', # Catch any I missed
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
