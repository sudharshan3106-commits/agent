import os
import glob
import re

html_files = glob.glob('*.html')
js_files = glob.glob('*.js')
py_files = glob.glob('backend/*.py')

all_files = html_files + js_files + py_files

# 1. Replace all Exabeam with SecureNetra
for file in all_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Simple replace
    new_content = content.replace('Exabeam', 'SecureNetra')
    new_content = new_content.replace('exabeam', 'securenetra')
    
    # Update index.html specifically with the new tagline and description
    if file == 'index.html':
        # Replace Tagline in Hero
        new_content = re.sub(
            r'<h1>Outsmart the Unseen with <span class="text-gradient">Behavioral Analytics</span></h1>',
            r'<h1><span class="text-gradient">Detect. Defend. Secure.</span></h1>',
            new_content
        )
        # Replace Hero description
        new_content = re.sub(
            r'<p>Enhancing cybersecurity through advanced threat detection and response.*?</p>',
            r'<p>SecureNetra is a smart cybersecurity system that monitors user activity, detects unusual behavior using machine learning, and provides real-time alerts to prevent cyber threats.</p>',
            new_content,
            flags=re.DOTALL
        )
        # Replace Hero badge
        new_content = new_content.replace('<div class="badge">Next-Gen SIEM Platform</div>', '<div class="badge">Intelligent Cybersecurity Threat Detection</div>')

    # Update Logo SVG in HTML if needed. Currently logo uses a CSS class .logo-icon.
    # We will update style.css separately.

    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)

print("Rebranding complete!")
