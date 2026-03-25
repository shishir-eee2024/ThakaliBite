@echo off
echo.
echo  ==========================================
echo   ThakaliBite - Starting Full App
echo   थकाली भोजनालय 🇳🇵
echo  ==========================================
echo.
echo  Starting Backend Server on port 5000...
start "ThakaliBite - Server" cmd /k "cd /d "%~dp0server" && npm run dev"

timeout /t 2 /nobreak >nul

echo  Starting Frontend on port 5173...
start "ThakaliBite - Client" cmd /k "cd /d "%~dp0client" && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo  ==========================================
echo   App is running!
echo   User:  http://localhost:5173
echo   Admin: http://localhost:5173/admin
echo  ==========================================
echo.
echo  Demo Login:
echo   Admin: admin@thakalibite.com / admin123
echo   User:  ram@example.com / user123
echo.
echo  Coupons: NAMASTE10, DASHAIN20, TIHAR15, NEWUSER30
echo.
pause
