import os
import glob

# Replace absolute localhost:5000 with relative paths in JS and HTML
js_files = glob.glob('backend/static/*.js')
html_files = glob.glob('backend/templates/*.html')

for file in js_files + html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content.replace('http://localhost:5000/api', '/api')
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)

print("Paths fixed!")
