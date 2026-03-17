@echo off
echo Starting CodeSense Backend (Working Mode)...
echo.
cd backend
echo Current directory: %cd%
echo.
echo Starting working server (no MongoDB required)...
node server-working.js
pause