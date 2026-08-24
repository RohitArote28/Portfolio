import os
import re

def main():
    filepath = './src/pages/About/AboutPage.jsx'
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Fix invisible hardcoded text colors
    content = content.replace('text-[#d4d4d8]', 'text-content-secondary')
    content = content.replace('text-[#e4e4e7]', 'text-content-primary/80')
    
    # 2. Add glassmorphism to tools chips
    # Replace solid background with glassmorphism
    content = content.replace('bg-background-surface border border-background-border', 
                              'bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-md border border-background-border')
    
    # 3. Make the shine animation visible in light mode
    content = content.replace('via-white/[0.07]', 'via-content-primary/[0.07]')
    
    # Let me check if Focus Areas or other places need tweaking
    # The gradient text in hero: from-[#e3dac9] via-[#e9d5ff] to-[#a78bfa]
    # In light mode, #e3dac9 is invisible against #F7F5F0!
    # Let's change it to something darker in light mode: from-[#a16207] via-[#7e22ce] to-[#6d28d9] dark:from-[#e3dac9] dark:via-[#e9d5ff] dark:to-[#a78bfa]
    # Wait, the code format in tailwind for gradient:
    # `text-transparent bg-clip-text bg-gradient-to-r from-[#e3dac9] via-[#e9d5ff] to-[#a78bfa]`
    # Let's fix that hero text gradient
    content = content.replace('from-[#e3dac9] via-[#e9d5ff] to-[#a78bfa]',
                              'from-[#a855f7] via-[#9333ea] to-[#4f46e5] dark:from-[#e3dac9] dark:via-[#e9d5ff] dark:to-[#a78bfa]')
                              
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

if __name__ == '__main__':
    main()
