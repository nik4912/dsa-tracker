#!/bin/bash

# Start DSA Tracker Application

echo "🚀 Starting DSA Tracker..."

# Start backend server
echo "📡 Starting backend server..."
cd backend
npm start &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend development server
echo "🎨 Starting frontend development server..."
cd ../
npm start &
FRONTEND_PID=$!

echo "✅ DSA Tracker is running!"
echo "📱 Frontend: http://localhost:3000"
echo "🗄️ Backend: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for user to stop
wait $FRONTEND_PID $BACKEND_PID
