# Collaboration Guide

## Getting Started

### For New Team Members

1. **Clone the Repository**
   ```bash
   git clone https://github.com/roshandavid1314/Firewatch---BramHacks.git
   cd Firewatch---BramHacks
   ```

2. **Install Dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Set Up Environment Variables**
   ```bash
   # Copy the example env file
   cd backend
   cp env.example .env
   
   # Edit .env and add your NASA API key (optional for simulation mode)
   ```

4. **Run the Application**
   ```bash
   # Terminal 1: Start backend server
   cd backend
   npm start
   
   # Terminal 2: Start frontend dev server
   cd frontend
   npm run dev
   ```

## Workflow

### Making Changes

1. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**
   - Write code
   - Test locally
   - Commit your changes

3. **Commit Your Work**
   ```bash
   git add .
   git commit -m "Description of your changes"
   ```

4. **Push Your Branch**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - Go to GitHub repository
   - Click "New Pull Request"
   - Select your branch
   - Add description and request review

### Branch Naming Convention
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring

## Project Structure

```
Firewatch---BramHacks/
├── backend/              # Node.js Express server
│   ├── server.js        # Main server file
│   ├── simulation.js    # Fire simulation logic
│   └── package.json
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── utils/       # Utility functions
│   │   └── App.jsx      # Main app component
│   └── package.json
└── README.md
```

## Important Files

- `backend/server.js` - API endpoints and fire data fetching
- `frontend/src/App.jsx` - Main application routing
- `frontend/src/components/MapDashboard.jsx` - Map view component
- `frontend/src/components/AmberAlert.jsx` - Alert notification component

## Need Help?

- Check the main README.md for setup instructions
- Review SETUP_GUIDE.md for troubleshooting
- Ask questions in GitHub Issues or team chat

