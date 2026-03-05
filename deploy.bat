@echo off
setlocal enabledelayedexpansion

echo ===================================================
echo     GitHub Pages Deployment Script (Vite/React)
echo ===================================================
echo.

REM 1. Get the remote repository URL from the parent git config
echo Fetching remote origin URL...
for /f "tokens=*" %%i in ('git config --get remote.origin.url') do set REPO_URL=%%i

if "%REPO_URL%"=="" (
    echo ERROR: Could not find remote 'origin' URL. 
    echo Please make sure you have a git remote added ^(e.g., git remote add origin ^<url^>^).
    goto end
)
echo Found remote: %REPO_URL%

REM Extract repo name from URL
REM E.g., https://github.com/user/repo.git or git@github.com:user/repo.git
REM We need everything after the last '/' and remove '.git'
for %%F in ("%REPO_URL%") do set REPO_NAME_WITH_GIT=%%~nxF
set REPO_NAME=%REPO_NAME_WITH_GIT:.git=%

echo Repository name: %REPO_NAME%
echo.

REM 2. Build the project with dynamic base
echo Building the project...
call npm run build -- --base=/%REPO_NAME%/
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    goto end
)
echo Build successful!
echo.

REM 3. Navigate to the build output directory
echo Navigating to 'dist' directory...
if not exist "dist" (
    echo ERROR: 'dist' directory not found. Did the build succeed?
    goto end
)
cd dist

REM 4. Initialize Git and commit the build files
echo Initializing temporary git repository in dist...
git init
git checkout -b main
git add -A
git commit -m "Automated deployment to gh-pages"

REM 5. Push to the gh-pages branch of the remote repository
echo.
echo Pushing to gh-pages branch on remote...
git push -f "%REPO_URL%" main:gh-pages

REM 6. Clean up and navigate back
cd ..
echo.
echo ===================================================
echo Deployment to gh-pages completed successfully!
echo ===================================================

:end
pause
