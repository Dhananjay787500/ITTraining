@echo off
echo ========================================
echo     EASY FIX - Port Error Solution
echo ========================================
echo.

echo This will fix the port 5000 error automatically.
echo.

echo Step 1: Closing all Node.js programs...
taskkill /IM node.exe /F >nul 2>&1

echo Step 2: Waiting 2 seconds...
timeout /t 2 /nobreak >nul

echo Step 3: Starting your website...
echo.
echo Website: http://localhost:4200
echo.
echo If you still get an error, run FIX_PORT_ERROR.bat
echo.

npm run dev

pause
