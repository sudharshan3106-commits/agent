import os
import shutil

# Create Flask folders
os.makedirs("backend/templates", exist_ok=True)
os.makedirs("backend/static", exist_ok=True)

# Move HTML files to templates
html_files = [f for f in os.listdir(".") if f.endswith(".html")]
for f in html_files:
    shutil.copy(f, f"backend/templates/{f}")

# Move CSS/JS to static
assets = [f for f in os.listdir(".") if f.endswith(".css") or f.endswith(".js")]
for f in assets:
    if f not in ["server.py", "requirements.txt", "rename.py", "update_logo.py"]:
        shutil.copy(f, f"backend/static/{f}")

print("Moved files successfully!")
