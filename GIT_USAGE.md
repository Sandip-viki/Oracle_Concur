# Git Usage Guide

## ✅ Project Successfully Pushed to GitHub

Repository: https://github.com/Sandip-viki/Concur

## Files Organized

### Pushed to GitHub:
- All source code (src/)
- Configuration files
- README.md
- .env.example (template without credentials)

### NOT Pushed (in .gitignore):
- .env (contains credentials)
- node_modules/
- test_files/ (all test and documentation files)

## After Making Changes

### 1. Check what changed:
```bash
git status
```

### 2. Add changes:
```bash
git add .
```

### 3. Commit with message:
```bash
git commit -m "Description of your changes"
```

### 4. Push to GitHub:
```bash
git push
```

## Quick Commands

### See commit history:
```bash
git log
```

### Pull latest changes:
```bash
git pull
```

### Discard local changes:
```bash
git checkout -- filename
```

### Create new branch:
```bash
git checkout -b feature-name
```

### Switch branch:
```bash
git checkout branch-name
```

## Important Notes

- ✅ Credentials are safe (.env is ignored)
- ✅ Test files are not pushed (test_files/ is ignored)
- ✅ Only production code is in GitHub
- ✅ Anyone cloning needs to create their own .env from .env.example

## For New Team Members

When cloning this repository:

1. Clone the repo:
```bash
git clone https://github.com/Sandip-viki/Concur.git
cd Concur
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file:
```bash
copy .env.example .env
```

4. Add credentials to .env file

5. Run the app:
```bash
npm run dev
```
