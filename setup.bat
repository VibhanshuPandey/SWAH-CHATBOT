@echo off
echo ========================================
echo SWAH AI Assistant MVP - Setup & Test
echo ========================================
echo.

echo [1/4] Checking environment variables...
if not exist .env (
    echo ❌ .env file not found!
    echo Creating from env.example...
    copy env.example .env
    echo ✅ .env file created
    echo.
    echo ⚠️  IMPORTANT: Please edit .env and add your Azure AI Foundation API key!
    echo.
    pause
    exit /b 1
) else (
    echo ✅ .env file exists
)

echo.
echo [2/4] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed

echo.
echo [3/4] Testing Azure AI Foundation connection...
call npm run test-api
if %errorlevel% neq 0 (
    echo.
    echo ❌ API connection failed!
    echo.
    echo 🔧 Troubleshooting steps:
    echo 1. Check your Azure AI Foundation API key in .env file
    echo 2. Verify the endpoint URL is correct
    echo 3. Ensure the deployment name exists
    echo 4. Check if you have proper permissions
    echo.
    echo 📝 You can still start the server, but chat functionality may not work.
    echo.
    set /p choice="Do you want to continue and start the server anyway? (y/n): "
    if /i "%choice%" neq "y" (
        echo Setup cancelled.
        pause
        exit /b 1
    )
) else (
    echo ✅ API connection successful!
)

echo.
echo [4/4] Starting the server...
echo.
echo 🚀 Server starting on http://localhost:3000
echo 📱 Widget available at: http://localhost:3000/widget/widget.html
echo 🔍 Health check: http://localhost:3000/health
echo 🧪 API test: http://localhost:3000/api/test
echo.
echo Press Ctrl+C to stop the server
echo.
call npm start
