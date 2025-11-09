#!/bin/bash
# Push script for Firewatch repository
echo "Pushing to GitHub..."
echo ""
echo "You'll be prompted for credentials:"
echo "  Username: roshandavid1314"
echo "  Password: Use a Personal Access Token (not your GitHub password)"
echo ""
echo "Get a token at: https://github.com/settings/tokens"
echo ""
read -p "Press Enter to continue..."
git push -u origin main
