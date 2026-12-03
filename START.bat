@echo off
title Competition.OS
cd /d "%~dp0"
echo.
echo ==========================================
echo   Competition.OS - Project Starter
echo ==========================================
echo.
echo Checking Node...
node -v
if errorlevel 1 (
  echo Node.js is not installed.
  pause
  exit /b 1
)
echo.
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo.
  echo npm could not download packages.
  echo Your network/npm connection may still have the ECONNRESET problem.
  echo.
  pause
  exit /b 1
)
echo.
echo Starting Competition.OS...
call npm run dev
pause
