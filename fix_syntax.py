import os

for root, _, files in os.walk('.'):
    if 'node_modules' in root or '.git' in root or '.pnpm' in root:
        continue
    for f in files:
        if f.endswith(('.ts', '.tsx', '.js', '.mjs', '.md', '.json')):
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8') as file:
                    content = file.read()
                if 'Ai Company' in content:
                    content = content.replace('Ai Company', 'AiCompany')
                    with open(path, 'w', encoding='utf-8') as file:
                        file.write(content)
                    print(f"Fixed {path}")
            except Exception as e:
                pass
