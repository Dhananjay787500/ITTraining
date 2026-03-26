@echo off
echo ========================================
echo    Push to GitHub - IT Training Institute
echo ========================================
echo.

echo This script will help you push your code to GitHub.
echo Make sure you have created a GitHub repository first!
echo.

REM Check if Git is initialized
if not exist ".git" (
    echo [1/4] Initializing Git repository...
    git init
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already exists
)

echo.
echo [2/4] Adding all files to Git...
git add .
echo ✅ Files added to Git

echo.
echo [3/4] Creating commit...
git commit -m "feat: initial commit - complete IT training institute website with all features"
if %errorlevel% neq 0 (
    echo ⚠️  Nothing to commit or commit failed
    echo This is normal if you haven't made changes
) else (
    echo ✅ Commit created successfully
)

echo.
echo [4/4] Pushing to GitHub...
echo.
echo IMPORTANT: Make sure you have:
echo 1. Created a repository on GitHub.com
echo 2. Added the remote origin
echo 3. If not, run: git remote add origin https://github.com/yourusername/repository-name.git
echo.

set /p remote_url="Enter your GitHub repository URL (or press Enter to skip): "
if not "%remote_url%"=="" (
    git remote add origin %remote_url%
    echo ✅ Remote repository added
)

echo.
echo Pushing to main branch...
git branch -M main
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo 🎉 SUCCESS! Your code has been pushed to GitHub!
    echo.
    echo Next steps:
    echo 1. Visit your GitHub repository
    echo 2. Check that all files are there
    echo 3. Go to Settings > Secrets > Actions to add environment variables
    echo.
) else (
    echo.
    echo ❌ Push failed. Common issues:
    echo.
    echo 1. Repository doesn't exist on GitHub
    echo    Solution: Create repository at https://github.com/new
    echo.
    echo 2. Authentication required
    echo    Solution: Configure Git credentials:
    echo    git config --global user.name "Your Name"
    echo    git config --global user.email "your.email@example.com"
    echo.
    echo 3. Permission denied
    echo    Solution: Use SSH key or personal access token
    echo.
    echo 4. Repository URL incorrect
    echo    Solution: Check your repository URL and try again
    echo.
    echo Please fix the issue and try again.
)

echo.
echo For detailed help, see GITHUB_SETUP.md
echo.
pause
