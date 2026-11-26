@echo off
REM Aslam Kirana Store - GitHub upload script (Windows)
REM Is folder me double-click karo (Git for Windows installed hona chahiye)

set /p GH_USER=GitHub username: 
set /p REPO=Repo name (default aslam-kirana-store): 
if "%REPO%"=="" set REPO=aslam-kirana-store

echo.
echo Pehle https://github.com/new par "%REPO%" naam ka EMPTY repo banao
echo (README / .gitignore / license add MAT karna). Phir koi key dabao.
pause

if not exist .git git init
git add .
git commit -m "Initial Aslam Kirana Store with Supabase & Vercel"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/%GH_USER%/%REPO%.git

echo.
echo Push ho raha hai... Password ki jagah GitHub Personal Access Token daalna.
git push -u origin main

echo.
echo Ho gaya! https://github.com/%GH_USER%/%REPO%
pause
