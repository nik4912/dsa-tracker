@echo off
echo 🚀 Starting DSA Tracker...

echo 📡 Starting backend server...
cd backend
start "Backend Server" cmd /k "npm start"

echo Waiting for backend to start...
timeout /t 3

echo 🎨 Starting frontend development server...
cd ..
start "Frontend Server" cmd /k "npm start"

echo ✅ DSA Tracker is running!
echo 📱 Frontend: http://localhost:3000
echo 🗄️ Backend: http://localhost:5000
echo.
echo Press any key to continue...
pause
