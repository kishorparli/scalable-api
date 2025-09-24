@echo off
echo Stopping all development servers...
echo.

echo Stopping processes on port 5000 (Backend)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    echo Killing process %%a...
    taskkill /PID %%a /F >nul 2>&1
)

echo Stopping processes on port 3000 (Frontend)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    echo Killing process %%a...
    taskkill /PID %%a /F >nul 2>&1
)

echo.
echo All servers stopped.
echo Press any key to exit...
pause >nul
