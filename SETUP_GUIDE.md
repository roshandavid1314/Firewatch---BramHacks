# 🚀 Quick Setup Guide - Troubleshooting Localhost Issues

## Problem: Localhost Not Working

If localhost isn't working, follow these steps:

## Step 1: Install Node.js

**You need Node.js installed first!**

### Option A: Download Installer (Easiest)
1. Go to: https://nodejs.org/
2. Download the **LTS version** (Long Term Support)
3. Run the installer
4. **Restart your terminal** after installation

### Option B: Using Homebrew (if you have it)
```bash
brew install node
```

### Verify Installation
Open a **new terminal** and run:
```bash
node --version
npm --version
```

You should see version numbers. If not, restart your terminal or computer.

---

## Step 2: Install Project Dependencies

Once Node.js is installed, run these commands:

```bash
# Navigate to project
cd "/Users/roshandavid/Downloads/RAAS 2.0"

# Install backend
cd backend
npm install

# Install frontend
cd ../frontend
npm install
```

---

## Step 3: Start the Servers

You need **TWO terminal windows**:

### Terminal 1 - Backend Server
```bash
cd "/Users/roshandavid/Downloads/RAAS 2.0/backend"
npm start
```

**Expected output:**
```
🚀 Backend server running on http://localhost:3001
📡 API endpoints:
   GET /api/health
   GET /api/fires
   GET /api/fires/nearby?lat=<lat>&lon=<lon>&radius=<km>
```

### Terminal 2 - Frontend Server
```bash
cd "/Users/roshandavid/Downloads/RAAS 2.0/frontend"
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## Step 4: Access the Application

1. **Keep both terminals running** (don't close them)
2. Open your web browser
3. Go to: **http://localhost:5173**
4. Allow location access when prompted

---

## Common Issues & Solutions

### ❌ "command not found: node" or "command not found: npm"
**Solution:** Node.js is not installed or not in PATH
- Install Node.js from nodejs.org
- **Restart your terminal** after installation
- If still not working, restart your computer

### ❌ "Port 3001 already in use"
**Solution:** Another process is using port 3001
```bash
# Find and kill the process
lsof -ti:3001 | xargs kill -9
```

### ❌ "Port 5173 already in use"
**Solution:** Vite will automatically use another port (check terminal output)

### ❌ "Cannot GET /" or blank page
**Solution:** 
- Make sure **both servers are running**
- Check browser console for errors (F12)
- Try hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### ❌ "Failed to fetch" or CORS errors
**Solution:**
- Make sure backend is running on port 3001
- Check backend terminal for errors
- Verify `backend/.env` file exists

### ❌ Map not loading
**Solution:**
- Check internet connection (Leaflet needs online access)
- Check browser console for errors
- Try a different browser

### ❌ Location not working
**Solution:**
- Allow location permissions in browser
- Check browser settings
- Try clicking "Update Location" button

---

## Quick Test

Test if backend is working:
```bash
curl http://localhost:3001/api/health
```

Should return:
```json
{"status":"ok","timestamp":"...","service":"Wildfire Proximity Alert System API"}
```

---

## Still Not Working?

1. Check both terminal windows for error messages
2. Check browser console (F12 → Console tab)
3. Verify Node.js is installed: `node --version`
4. Make sure you're using the correct URLs:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

---

## Need Help?

Check the main README.md for more detailed information.

