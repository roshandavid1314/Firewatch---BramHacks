# EXACT STEPS TO PUSH TO GITHUB

Follow these steps EXACTLY in order.

## METHOD 1: GitHub Desktop (EASIEST - DO THIS FIRST)

### Step 1: Download GitHub Desktop
1. Open your web browser
2. Go to: https://desktop.github.com/
3. Click the big green button that says "Download for macOS"
4. Wait for the download to finish
5. Open the downloaded file (GitHubDesktop.dmg)
6. Drag GitHub Desktop to your Applications folder
7. Open GitHub Desktop from Applications

### Step 2: Sign In to GitHub Desktop
1. When GitHub Desktop opens, click "Sign in to GitHub.com"
2. Click "Sign in with your browser"
3. A browser window will open
4. Sign in with your GitHub account (username: roshandavid1314)
5. Authorize GitHub Desktop
6. Go back to GitHub Desktop - you should now be signed in

### Step 3: Add Your Project
1. In GitHub Desktop, click "File" in the top menu
2. Click "Add Local Repository"
3. Click the "Choose..." button
4. In the file picker, navigate to: Downloads → RAAS 2.0
5. Click "Open" or "Choose"
6. Click "Add Repository" button

### Step 4: Publish to GitHub
1. You should now see your 4 commits in GitHub Desktop
2. Look at the top right of the window
3. Click the blue button that says "Publish repository"
4. A popup will appear
5. Repository name should say: "Firewatch---BramHacks"
6. Make sure "Keep this code private" is UNCHECKED (unless you want it private)
7. Click "Publish Repository" button
8. Wait a few seconds
9. Done! Your code is now on GitHub

### Step 5: Verify
1. Open your web browser
2. Go to: https://github.com/roshandavid1314/Firewatch---BramHacks
3. You should see all your files and folders

---

## METHOD 2: Command Line (If GitHub Desktop doesn't work)

### Step 1: Create Personal Access Token
1. Open your web browser
2. Go to: https://github.com/settings/tokens
3. Click the button that says "Generate new token"
4. Click "Generate new token (classic)"
5. In the "Note" field, type: Firewatch Project
6. Under "Expiration", choose "90 days" or "No expiration"
7. Scroll down to "Select scopes"
8. Check the box next to "repo" (this will check all repo sub-boxes)
9. Scroll all the way to the bottom
10. Click the green button "Generate token"
11. IMPORTANT: Copy the token immediately (it starts with ghp_)
12. Save it somewhere safe - you won't see it again!

### Step 2: Open Terminal
1. Press Command + Space (to open Spotlight)
2. Type: Terminal
3. Press Enter
4. Terminal window opens

### Step 3: Navigate to Your Project
1. In Terminal, type exactly this:
   ```
   cd "/Users/roshandavid/Downloads/RAAS 2.0"
   ```
2. Press Enter
3. You should see the prompt change

### Step 4: Push to GitHub
1. In Terminal, type exactly this:
   ```
   git push -u origin main
   ```
2. Press Enter
3. It will ask for "Username for 'https://github.com':"
4. Type: roshandavid1314
5. Press Enter
6. It will ask for "Password for 'https://roshandavid1314@github.com':"
7. PASTE YOUR TOKEN HERE (the one that starts with ghp_)
8. Press Enter
9. Wait - it should say "Writing objects" and show progress
10. When it says "done" or shows a success message, you're done!

### Step 5: Verify
1. Open your web browser
2. Go to: https://github.com/roshandavid1314/Firewatch---BramHacks
3. You should see all your files

---

## IF STILL NOT WORKING - Try This:

If the repository already exists on GitHub but is empty, try this:

1. In Terminal, type:
   ```
   cd "/Users/roshandavid/Downloads/RAAS 2.0"
   ```
2. Press Enter
3. Then type:
   ```
   git push -u origin main --force
   ```
4. Press Enter
5. Enter username: roshandavid1314
6. Enter password: your token

---

## COMMON ERRORS AND FIXES:

**Error: "fatal: could not read Username"**
- You need to create a token (see Method 2, Step 1)

**Error: "Authentication failed"**
- Make sure you're using the TOKEN, not your GitHub password
- Make sure the token has "repo" scope checked

**Error: "Repository not found"**
- Check the repository name is exactly: Firewatch---BramHacks
- Make sure you're signed in to the right GitHub account

**Error: "Permission denied"**
- Your token doesn't have the right permissions
- Create a new token and make sure "repo" is checked

---

## NEED HELP?

If nothing works, tell me:
1. Which method did you try? (GitHub Desktop or Command Line)
2. What exact error message did you see?
3. At which step did it fail?

