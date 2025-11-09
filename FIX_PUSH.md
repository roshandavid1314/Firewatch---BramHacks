# Fix: Connect Local Project to GitHub Repository

## Step-by-Step Solution

### Option 1: GitHub Desktop (RECOMMENDED - Easiest!)

1. **Download GitHub Desktop** (if you don't have it):
   - Go to: https://desktop.github.com/
   - Download and install

2. **Open GitHub Desktop**

3. **Add Your Local Repository**:
   - Click "File" → "Add Local Repository"
   - Click "Choose..." button
   - Navigate to: `/Users/roshandavid/Downloads/RAAS 2.0`
   - Click "Add"

4. **Publish to GitHub**:
   - You should see your 4 commits listed
   - Click "Publish repository" button (top right, blue button)
   - Repository name: `Firewatch---BramHacks`
   - Make sure "Keep this code private" is UNCHECKED (unless you want it private)
   - Click "Publish Repository"

Done! Your code is now on GitHub.

### Option 2: Command Line with Token

1. **Create Personal Access Token**:
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name: "Firewatch Project"
   - Expiration: 90 days (or No expiration)
   - Check the box: **repo** (this gives full repository access)
   - Scroll down and click "Generate token"
   - **COPY THE TOKEN** (it starts with `ghp_`)

2. **Push Your Code**:
   Open Terminal and run:
   ```bash
   cd "/Users/roshandavid/Downloads/RAAS 2.0"
   git push -u origin main
   ```

3. **When Prompted**:
   - Username: `roshandavid1314`
   - Password: **Paste your token** (NOT your GitHub password)

### Option 3: If Repository Already Exists on GitHub

If the repository already exists but is empty, you might need to force push:

```bash
cd "/Users/roshandavid/Downloads/RAAS 2.0"
git push -u origin main --force
```

⚠️ Only use --force if the repository is empty!

## Troubleshooting

**Error: "Repository not found"**
- Check repository name matches exactly: `Firewatch---BramHacks`
- Make sure you have access to the repository

**Error: "Authentication failed"**
- Make sure you're using a token, not your password
- Check the token has `repo` scope

**Error: "Permission denied"**
- Your token might not have the right permissions
- Create a new token with `repo` scope

## Verify It Worked

After pushing, check:
- Go to: https://github.com/roshandavid1314/Firewatch---BramHacks
- You should see all your files and 4 commits
