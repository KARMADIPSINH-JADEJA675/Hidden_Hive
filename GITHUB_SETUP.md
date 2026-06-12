# 📤 Git Setup & Push Instructions

Follow these steps to push your HiddenHive project to GitHub:

## Step 1: Initialize Git (if not already done)

```bash
cd gujrat_updated
git init
```

## Step 2: Add All Files

```bash
git add .
```

## Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: HiddenHive - Travel guide for discovering Gujarat's hidden gems"
```

## Step 4: Add Remote Repository

```bash
git remote add origin https://github.com/KARMADIPSINH-JADEJA675/Hidden_Hive.git
```

## Step 5: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## Step 6: Verify

Visit your repository on GitHub to confirm all files are uploaded.

---

### If Repository Already Exists

If you're updating an existing repository:

```bash
git add .
git commit -m "Update: Improved project structure with README and documentation"
git push origin main
```

### Common Commands

```bash
# Check git status
git status

# View commit history
git log

# Check remote configuration
git remote -v

# Update existing files
git add .
git commit -m "Your commit message"
git push
```

### ⚠️ Important Notes

1. ✅ **Files to include**: All HTML, CSS, JS, assets, and config files
2. ✅ **Should be in repo**: package.json, README.md, .gitignore, LICENSE
3. ❌ **Exclude from repo**: 
   - `.env` (contains sensitive credentials)
   - `node_modules/` (auto-excluded by .gitignore)
   - `.git/` folder
4. ✅ **Document secrets separately** in README as shown in installation section

### GitHub Repository Settings

After pushing, configure on GitHub:

1. Go to your repository settings
2. Add a description: "🗺️ Travel guide for discovering popular and hidden places in Gujarat with AI-powered trip planning"
3. Add topics: `travel`, `gujarati`, `tourism`, `ai`, `nodejs`, `express`, `mysql`
4. Enable GitHub Pages if needed (for static site hosting)

---

**Good luck pushing to GitHub! 🚀**
