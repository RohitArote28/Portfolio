import os
import re

def main():
    public_dir = './public'
    src_dir = './src'
    
    # 1. Get all .avif filenames from public
    avif_files = [f for f in os.listdir(public_dir) if f.casefold().endswith('.avif')]
    print(f"Found {len(avif_files)} AVIF files: {avif_files}")
    
    # 2. Build a mapping of basenames to the exact AVIF filename
    basename_map = {}
    for f in avif_files:
        basename = os.path.splitext(f)[0]
        basename_map[basename.casefold()] = f
    
    # 3. Compile a regex pattern to find existing image references
    # It will match any String that looks like /filename.webp, filename.png, etc
    # and if the filename exists in our basename_map, we'll replace it!
    
    for subdir, _, files in os.walk(src_dir):
        for file in files:
            if not file.casefold().endswith(('.jsx', '.js', '.tsx', '.ts')):
                continue
            
            filepath = os.path.join(subdir, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content
            
            # Simple manual string replacement to be safe and thorough against URL encoded spaces 
            # like %20 versus spaces in the file system.
            for basename, new_file in basename_map.items():
                # The codebase might use actual spaces or "%20"
                encoded_base = basename.replace(' ', '%20')
                
                # Check for .webp
                new_content = re.sub(re.escape(basename) + r'\.webp', new_file, new_content, flags=re.IGNORECASE)
                new_content = re.sub(re.escape(encoded_base) + r'\.webp', new_file, new_content, flags=re.IGNORECASE)
                
                # Check for .png
                new_content = re.sub(re.escape(basename) + r'\.png', new_file, new_content, flags=re.IGNORECASE)
                new_content = re.sub(re.escape(encoded_base) + r'\.png', new_file, new_content, flags=re.IGNORECASE)
                
                # Check for .jpg
                new_content = re.sub(re.escape(basename) + r'\.jpg', new_file, new_content, flags=re.IGNORECASE)
                new_content = re.sub(re.escape(encoded_base) + r'\.jpg', new_file, new_content, flags=re.IGNORECASE)

            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Updated images in: {filepath}")

if __name__ == '__main__':
    main()
