# How to Push to GitHub

Your code is committed locally and ready to push! Here's how to get it on GitHub:

## Option 1: GitHub Desktop (Easiest) ⭐

1. **Download GitHub Desktop** (if you don't have it)
   - Go to: https://desktop.github.com/
   - Install and sign in with your GitHub account

2. **Add the Repository**
   - Open GitHub Desktop
   - Click "File" → "Add Local Repository"
   - Navigate to: `/Users/roshandavid/Downloads/RAAS 2.0`
   - Click "Add Repository"

3. **Publish to GitHub**
   - Click "Publish repository" button (top right)
   - Repository name: `Firewatch---BramHacks`
   - Make sure "Keep this code private" is unchecked (unless you want it private)
   - Click "Publish Repository"

Done! Your code is now on GitHub and your coworkers can access it.

## Option 2: Personal Access Token

1. **Create a Personal Access Token**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name it: "Firewatch Project"
   - Check the `repo` checkbox (this gives full repository access)
   - Click "Generate token"
   - **COPY THE TOKEN** (you won't see it again!)

2. **Push Using Terminal**
   ```bash
   cd "/Users/roshandavid/Downloads/RAAS 2.0"
   git remote set-url origin https://github.com/roshandavid1314/Firewatch---BramHacks.git
   git push -u origin main
   ```

3. **When Prompted:**
   - Username: `roshandavid1314`
   - Password: **Paste your token** (not your GitHub password)

## Option 3: SSH Key (Advanced)

If you have SSH keys set up with GitHub, you can use:
```bash
git remote set-url origin git@github.com:roshandavid1314/Firewatch---BramHacks.git
git push -u origin main
```

## After Pushing

Once your code is on GitHub, your coworkers can:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/roshandavid1314/Firewatch---BramHacks.git
   ```

2. **Install dependencies:**
   ```bash
   cd Firewatch---BramHacks/backend && npm install
   cd ../frontend && npm install
   ```

3. **Start working:**
   - See `.github/COLLABORATION.md` for workflow guidelines
   - Create branches for new features
   - Submit pull requests for code review

## Current Status

✅ Code is committed locally (3 commits ready)
✅ Remote repository is configured
⏳ Waiting for push to GitHub

Your commits:
- Initial commit: Wildfire Proximity Alert System
- Update fonts to Roboto and Montserrat
- Add collaboration guide and update gitignore

