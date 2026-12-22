import os
import re

def check_usestate_imports(directory):
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith('.jsx') or file.endswith('.js'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                    if 'useState' in content and 'import' in content:
                        if not re.search(r'import.*useState.*from', content):
                            if 'React.useState' not in content:
                                print(f"Potential missing useState import in: {path}")

check_usestate_imports('d:/priority/Free-Lancing-Project/client/src')
