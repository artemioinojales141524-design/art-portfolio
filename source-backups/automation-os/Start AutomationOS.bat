@echo off
title AutomationOS Server
cd /d "%~dp0"
echo ============================================
echo   Starting AutomationOS...
echo   Keep this window OPEN while you use the app.
echo   Close it (or press Ctrl+C) to stop.
echo ============================================
echo.
echo   Opening http://localhost:8091 in your browser...
start "" "http://localhost:8091"
py -m http.server 8091
if errorlevel 1 python -m http.server 8091
pause
