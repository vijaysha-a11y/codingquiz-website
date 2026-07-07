@echo off
REM Quick Start Guide - Online Quiz Application Frontend (Windows)

echo.
echo ======================================
echo. 🎉 Online Quiz Application Frontend 🎉
echo ======================================
echo.

REM Check Node.js
echo Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Node.js not found. Please install Node.js v14+
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% found
echo.

REM Check npm
echo Checking npm installation...
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ✗ npm not found. Please install npm
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✓ npm %NPM_VERSION% found
echo.

REM Install dependencies
echo Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ✗ Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed
echo.

REM Show configuration
echo ⚙️  Configuration:
echo Backend API: http://localhost:8080
echo Frontend URL: http://localhost:3000
echo.

REM Show instructions
echo 🚀 To start the development server:
echo npm start
echo.

echo 🏗️  To build for production:
echo npm run build
echo.

echo 🧪 To run tests:
echo npm test
echo.

echo 📝 Important Notes:
echo 1. Make sure the backend server is running on port 8080
echo 2. The frontend will run on port 3000
echo 3. Register a new account or login with existing credentials
echo 4. Check browser console ^(F12^) for any errors
echo.

echo ✓ Ready to start! 🎉
echo.
echo Press any key to continue...
pause >nul
