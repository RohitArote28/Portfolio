import os
import re

replacements = [
    ('py-24', 'py-16', 'md:py-24', 'py-'),
    ('py-32', 'py-20', 'md:py-32', 'py-'),
    ('pb-24', 'pb-16', 'md:pb-24', 'pb-'),
    ('pt-24', 'pt-16', 'md:pt-24', 'pt-'),
    ('pt-32', 'pt-24', 'md:pt-32', 'pt-'),
    ('pb-32', 'pb-24', 'md:pb-32', 'pb-'),

    ('mb-12', 'mb-9', 'md:mb-12', 'mb-'),
    ('mt-12', 'mt-9', 'md:mt-12', 'mt-'),
    ('mb-16', 'mb-12', 'md:mb-16', 'mb-'),
    ('mt-16', 'mt-12', 'md:mt-16', 'mt-'),
    ('mb-10', 'mb-8', 'md:mb-10', 'mb-'),
    ('mb-8', 'mb-6', 'md:mb-8', 'mb-'),

    ('gap-8', 'gap-6', 'md:gap-8', 'gap-'),
    ('gap-6', 'gap-4', 'md:gap-6', 'gap-'),
    ('gap-4', 'gap-3', 'md:gap-4', 'gap-'),

    ('p-6', 'p-4', 'md:p-6', 'p-'),
    ('p-8', 'p-5', 'md:p-8', 'p-'),
    ('py-6', 'py-4', 'md:py-6', 'py-'),
    ('py-8', 'py-5', 'md:py-8', 'py-'),
    ('px-6', 'px-4', 'md:px-6', 'px-'),
    ('px-8', 'px-5', 'md:px-8', 'px-'),
]

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    lines = content.split('\n')
    new_lines = []

    for line in lines:
        new_line = line
        for old_cls, new_mob, new_md, prefix in replacements:
            # We look for exactly old_cls preceded by a boundary and NOT preceded by md: or lg: or sm: etc.
            pattern = r'\b(?<!md:)(?<!sm:)(?<!lg:)(?<!xl:)(?<!2xl:)' + re.escape(old_cls) + r'\b'
            
            # Check if this rule applies
            if re.search(pattern, new_line):
                # Check if there's already an md: / lg: / sm: modifier for this prefix
                has_md = bool(re.search(r'\b(md:|sm:|lg:|xl:|2xl:|)[a-z-]*' + re.escape(prefix) + r'\d', new_line) and re.search(r'\b(md:|lg:|sm:|xl:|2xl:|)[a-z-]*' + re.escape(prefix) + r'\d', new_line).group(0).startswith(('md:', 'sm:', 'lg:', 'xl:', '2xl:')))
                # Wait, simpler: check if "md:prefix", "lg:prefix", "sm:prefix" etc is in the line
                has_responsive = bool(re.search(r'\b(md:|sm:|lg:|xl:|2xl:|max-md:)' + re.escape(prefix) + r'[0-9a-z-]+\b', new_line))

                if has_responsive:
                    # just inject the mobile change
                    new_line = re.sub(pattern, new_mob, new_line)
                else:
                    # inject both
                    new_line = re.sub(pattern, f"{new_mob} {new_md}", new_line)
        new_lines.append(new_line)

    new_content = '\n'.join(new_lines)
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated: {filepath}")

def main():
    dirs = [
        'src/pages/CaseStudy',
        'src/components/case-studies'
    ]
    for d in dirs:
        for subdir, _, files in os.walk(d):
            if 'synapse' in subdir.lower() or 'synapse' in subdir:
                continue
            for file in files:
                if file.endswith('.jsx') and 'Synapse' not in file:
                    filepath = os.path.join(subdir, file)
                    process_file(filepath)

if __name__ == "__main__":
    main()
