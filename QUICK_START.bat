@echo off
echo ========================================
echo    IT Training Institute - Quick Start
echo ========================================
echo.

echo This script will help you start the website easily.
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js is installed
node --version

REM Check if MongoDB is running
sc query MongoDB >nul 2>&1
if %errorlevel% neq 0 (
    echo Starting MongoDB service...
    net start MongoDB
    if %errorlevel% neq 0 (
        echo WARNING: Could not start MongoDB automatically
        echo Please make sure MongoDB is installed
        echo.
    ) else (
        echo ✓ MongoDB started successfully
    )
) else (
    echo ✓ MongoDB is already running
)

echo.
echo Starting the website...
echo This will open both the backend server and frontend
echo.
echo Website will be available at: http://localhost:4200
echo API will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the servers
echo.

REM Start the application
npm run dev

pause
