@echo off
echo ========================================================
echo   M.CRAFT BAKERY - DEPLOYMENT FIX TOOL
echo ========================================================
echo.

:: Step 0: Check for Git repository
if not exist .git (
    echo Step 0: Initializing Git repository...
    git init
    echo [OK] Git repository initialized.
    echo.
)

echo Step 1: Cleaning up Git tracking...
git rm -r --cached node_modules >nul 2>&1
echo [OK] Removed node_modules from Git cache.
echo.

echo Step 2: Adding .gitignore...
echo node_modules > .gitignore
echo dist >> .gitignore
echo .DS_Store >> .gitignore
echo *.local >> .gitignore
echo .vercel >> .gitignore
echo [OK] .gitignore created/updated.
echo.

echo Step 3: Committing fixes...
git add .
git commit -m "Fix: Deployment for M.Craft Bakery website"
echo [OK] Changes committed (M.Craft Bakery Deployment).
echo.

echo Step 4: Pushing to GitHub...
echo.
echo Please ensure your GitHub repository is connected to Vercel.
echo Press any key to push to 'main' branch...
echo (If this fails, ensure you have set the remote origin: git remote add origin YOUR_URL)
pause >nul
git push origin main
echo.

echo ========================================================
echo   DONE! Vercel should be building your site now.
echo   Check your site at your Vercel URL.
echo ========================================================
pause
