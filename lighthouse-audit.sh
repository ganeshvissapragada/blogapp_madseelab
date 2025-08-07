#!/bin/bash

# Script to run a clean Lighthouse audit for the BlogSphere app

# Build the project
echo "Building the project..."
npm run build

# Serve the production build with a special Lighthouse parameter
echo "Starting server for Lighthouse audit..."
npx serve -s dist &
SERVER_PID=$!

# Give the server time to start
sleep 2

# Print instructions
echo ""
echo "=============================================="
echo "Lighthouse Audit Instructions"
echo "=============================================="
echo "1. Open Chrome and navigate to: http://localhost:3000?lighthouse"
echo "2. Open Chrome DevTools (F12 or Cmd+Option+I)"
echo "3. Go to the Lighthouse tab"
echo "4. Click 'Analyze page load'"
echo "5. Wait for the audit to complete"
echo ""
echo "NOTE: Please close any other tabs with the same origin before running the audit"
echo "Press Ctrl+C when done to stop the server"
echo "=============================================="

# Wait for user to press Ctrl+C
wait $SERVER_PID
