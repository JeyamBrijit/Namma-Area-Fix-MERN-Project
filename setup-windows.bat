@echo off
cd /d "%~dp0"
echo Installing root tools...
call npm.cmd install
if errorlevel 1 goto failed
echo Installing backend dependencies...
call npm.cmd install --prefix server
if errorlevel 1 goto failed
echo Installing frontend dependencies...
call npm.cmd install --prefix client
if errorlevel 1 goto failed
echo.
echo Setup complete. Copy server\.env.example to server\.env and client\.env.example to client\.env.
echo Then run start-windows.bat
pause
exit /b 0
:failed
echo Installation failed. Check your internet connection and Node.js installation.
pause
exit /b 1
