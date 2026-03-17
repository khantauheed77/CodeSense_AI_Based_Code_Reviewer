@echo off
echo Starting CodeSense Backend Server...
echo.
cd backend
echo Current directory: %cd%
echo.
echo Checking if node_modules exists...
if not exist node_modules (
    echo Installing dependencies...
    npm install
)
echo.
echo Starting server...
node start-server.js
pause