@echo off
echo ========================================
echo    Fix Port 5000 Error - IT Training
echo ========================================
echo.

echo The error means port 5000 is already in use.
echo Let's find and stop the program using it...
echo.

REM Find process using port 5000
echo [1/3] Finding process using port 5000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":5000"') do (
    set PID=%%a
)
echo Process ID: %PID%

if "%PID%"=="" (
    echo No process found using port 5000
    echo Trying a different approach...
    goto alternative
)

echo.
echo [2/3] Stopping the process...
taskkill /PID %PID% /F
if %errorlevel% equ 0 (
    echo ✅ Process stopped successfully!
) else (
    echo ❌ Could not stop the process
    echo Trying alternative method...
    goto alternative
)

goto start_server

:alternative
echo.
echo [Alternative Method] Finding all Node.js processes...
tasklist | findstr "node.exe"
if %errorlevel% equ 0 (
    echo Found Node.js processes. Stopping them...
    taskkill /IM node.exe /F
    echo ✅ All Node.js processes stopped
) else (
    echo No Node.js processes found
    echo Let's try changing the port instead...
    goto change_port
)

:start_server
echo.
echo [3/3] Starting your website...
echo.
echo Website will be available at: http://localhost:4200
echo API will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the servers
echo.

REM Start the application
npm run dev

goto end

:change_port
echo.
echo Changing server port to 5001...
echo.
echo Creating new configuration...
(
echo PORT=5001
echo MONGODB_URI=mongodb://localhost:27017/training-institute
echo JWT_SECRET=my-super-secret-jwt-key-change-this-in-production
echo JWT_EXPIRE=7d
echo NODE_ENV=development
echo FRONTEND_URL=http://localhost:4200
) > server\.env

echo.
echo Starting website on port 5001...
echo Website: http://localhost:4200
echo API: http://localhost:5001
echo.
npm run dev

:end
pause
