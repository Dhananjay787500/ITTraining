@echo off
echo ========================================
echo   Installation Check - IT Training
echo ========================================
echo.

echo Checking required software...
echo.

REM Check Node.js
echo [1/3] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is NOT installed
    echo    Download from: https://nodejs.org/
) else (
    echo ✅ Node.js is installed
    node --version
)
echo.

REM Check npm
echo [2/3] Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is NOT installed
) else (
    echo ✅ npm is installed
    npm --version
)
echo.

REM Check MongoDB
echo [3/3] Checking MongoDB...
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ MongoDB is NOT installed
    echo    Download from: https://www.mongodb.com/try/download/community
) else (
    echo ✅ MongoDB is installed
    mongod --version
)
echo.

REM Check project files
echo Checking project files...
if exist "package.json" (
    echo ✅ package.json found
) else (
    echo ❌ package.json NOT found
)

if exist "server" (
    echo ✅ server folder found
) else (
    echo ❌ server folder NOT found
)

if exist "client" (
    echo ✅ client folder found
) else (
    echo ❌ client folder NOT found
)

if exist "server\.env" (
    echo ✅ .env configuration found
) else (
    echo ❌ .env configuration NOT found
    echo    Please create server\.env file
)

echo.
echo ========================================
echo Installation check complete!
echo ========================================
echo.

REM Summary
echo Summary:
echo - If all items show ✅, you're ready to run the website
echo - If any items show ❌, please install the missing software
echo.
echo Next steps:
echo 1. Install any missing software
echo 2. Run QUICK_START.bat to start the website
echo 3. Open http://localhost:4200 in your browser
echo.

pause
