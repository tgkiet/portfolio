#!/usr/bin/env python3
"""Migrate a clean existing Git repository to v8 without touching its .git metadata.

Usage: python3 scripts/install_into_repo.py /absolute/path/to/portfolio_inocean

Requires a clean working tree because files are replaced. Run on a backup branch.
"""
from pathlib import Path
import shutil
import subprocess
import sys

SOURCE = Path(__file__).resolve().parent.parent
DIRECTORIES = ('src', 'public', 'docs', 'scripts', '.github', 'tests')
FILES = ('README.md', 'package.json', 'tsconfig.json', 'vite.config.ts', 'index.html', '.gitignore', 'AGENTS.md')
OBSOLETE_V6 = ('src/App.jsx', 'src/main.jsx', 'src/content.js', 'src/styles.css', 'vite.config.js')


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python3 scripts/install_into_repo.py PATH_TO_REPOSITORY')
    target = Path(sys.argv[1]).expanduser().resolve()
    if not (target / '.git').exists():
        raise SystemExit('Refusing to copy: target is not an existing Git repository.')
    if target == SOURCE or target in SOURCE.parents or SOURCE in target.parents:
        raise SystemExit('Refusing to copy source into itself or a nested folder.')
    status = subprocess.run(
        ['git', '-C', str(target), 'status', '--porcelain'],
        capture_output=True, text=True, check=False,
    )
    if status.returncode != 0:
        raise SystemExit('Git status failed. Check that Git is installed and the repo is valid.')
    if status.stdout.strip():
        raise SystemExit('Your repo has uncommitted or untracked changes. Commit, stash or back them up before migration.')

    for folder in DIRECTORIES:
        shutil.copytree(
            SOURCE / folder, target / folder,
            dirs_exist_ok=True,
            ignore=shutil.ignore_patterns('node_modules', 'dist', '.git', '__pycache__', '.DS_Store'),
        )
    for filename in FILES:
        shutil.copy2(SOURCE / filename, target / filename)
    for name in OBSOLETE_V6:
        legacy = target / name
        if legacy.is_file():
            legacy.unlink()

    print(f'Copied Portfolio v8 into: {target}')
    print('The .git directory/file was left untouched.')
    print('Review git status, install dependencies, run checks and then commit.')


if __name__ == '__main__':
    main()
