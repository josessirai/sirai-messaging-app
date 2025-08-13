@echo off
echo ====================================
echo  Sirai Messaging App Setup
echo ====================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo After installing Node.js, run this setup script again.
    pause
    exit /b 1
)

echo Node.js found! Installing dependencies...
echo.

npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ====================================
echo  Setup Complete!
echo ====================================
echo.
echo To start the messaging app, run:
echo   npm start
echo.
echo Then open your browser and go to:
echo   http://localhost:3000
echo.
echo Press any key to start the app now...
pause >nul

echo Starting Sirai Messaging App...
npm start
