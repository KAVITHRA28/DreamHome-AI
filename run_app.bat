@echo off
title DreamHome AI Platform Launcher
echo ========================================================
echo       DreamHome AI - Construction Planning Platform
echo ========================================================
echo.

set "WORKSPACE=%~dp0"

echo [1/2] Starting Next.js Web App on http://localhost:3000 ...
start "DreamHome AI Web Server" cmd /k "pushd "%WORKSPACE%" && npm.cmd run dev"

echo Waiting for Next.js to initialize...
timeout /t 5 /nobreak >nul

echo [2/2] Launching DreamHome AI in your default browser...
start http://localhost:3000

echo.
echo ========================================================
echo  DreamHome AI running at: http://localhost:3000
echo  User Dashboard at:       http://localhost:3000/dashboard
echo  My Projects at:          http://localhost:3000/projects
echo  User Profile at:         http://localhost:3000/profile
echo  Login page at:           http://localhost:3000/login
echo  Sign Up page at:          http://localhost:3000/signup
echo  5-Step Wizard at:         http://localhost:3000/wizard
echo  Generated Dossier at:     http://localhost:3000/plan
echo ========================================================
echo Keep the server terminal window open while working.
pause

