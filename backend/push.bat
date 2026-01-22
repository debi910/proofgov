@echo off
cd /d "C:\Users\RATNA SUBHASH\OneDrive\Desktop\LANGUAGES\proofgov"
echo Checking git status...
git status --short
echo.
echo Pushing to GitHub...
git push origin main --force
echo Done!
pause
