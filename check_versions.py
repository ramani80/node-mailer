# check_versions.py
import subprocess
import re

def get_outdated_lang_packages():
    result = subprocess.run(['pip', 'list', '--outdated'], capture_output=True, text=True)
    lines = result.stdout.strip().split('\n')[2:]  # Skip header lines
    outdated = [line for line in lines if re.match(r'^lang', line)]
    return '\n'.join(outdated) if outdated else 'All Lang packages are up to date.'

with open("outdated.txt", "w") as f:
    f.write(get_outdated_lang_packages())
