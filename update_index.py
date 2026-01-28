import sys

input_file = 'index.html'
output_file = 'index.html'

with open(input_file, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Removal range: lines 108 to 5934 (1-based)
# 0-based: lines[107] to lines[5933]
new_lines = lines[:107] + ['    <link rel="stylesheet" href="src/style.css">\n'] + lines[5934:]

with open(output_file, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f"Successfully updated {output_file}")
