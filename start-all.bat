@echo off
echo ========================================
echo   Employee Management System
echo ========================================
echo.
echo Starting Backend Server on port 3001...
start "Backend Server - DO NOT CLOSE" cmd /k "node server.js"
echo.
timeout /t 3 /nobreak
echo Starting Frontend on port 5173...
start "Frontend - DO NOT CLOSE" cmd /k "npm run dev"
echo.
echo ========================================
echo Both servers are starting...
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:5173
echo.
echo IMPORTANT: Keep both windows open!
echo ========================================
echo.
pause
