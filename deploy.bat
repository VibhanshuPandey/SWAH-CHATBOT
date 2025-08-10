@echo off
echo 🚀 SWAH AI Assistant Deployment Script
echo ======================================

REM Check if .env file exists
if not exist .env (
    echo ❌ .env file not found. Please create one from env.example
    pause
    exit /b 1
)

echo.
echo Choose deployment platform:
echo 1) Heroku
echo 2) Vercel
echo 3) Docker (Local)
echo 4) Railway
echo 5) All platforms
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto heroku
if "%choice%"=="2" goto vercel
if "%choice%"=="3" goto docker
if "%choice%"=="4" goto railway
if "%choice%"=="5" goto all
echo ❌ Invalid choice. Please run the script again.
pause
exit /b 1

:heroku
echo 📦 Deploying to Heroku...
heroku --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Heroku CLI not found. Please install it first.
    echo    Visit: https://devcenter.heroku.com/articles/heroku-cli
    pause
    exit /b 1
)

heroku create swah-ai-assistant-%random%
for /f "tokens=1,2 delims==" %%a in (.env) do (
    if not "%%a"=="" if not "%%a:~0,1%"=="#" (
        heroku config:set %%a=%%b
    )
)

git add .
git commit -m "Deploy to Heroku"
git push heroku main
echo ✅ Deployed to Heroku!
goto end

:vercel
echo 📦 Deploying to Vercel...
vercel --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Vercel CLI not found. Please install it first.
    echo    npm install -g vercel
    pause
    exit /b 1
)

vercel --prod
echo ✅ Deployed to Vercel!
goto end

:docker
echo 🐳 Deploying with Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker not found. Please install Docker Desktop first.
    pause
    exit /b 1
)

docker-compose up -d --build
echo ✅ Deployed with Docker!
echo 🌐 Your app is available at: http://localhost:3000
goto end

:railway
echo 🚂 Deploying to Railway...
railway --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Railway CLI not found. Please install it first.
    echo    npm install -g @railway/cli
    pause
    exit /b 1
)

railway up
echo ✅ Deployed to Railway!
goto end

:all
echo 🔄 Deploying to all platforms...
call :heroku
call :vercel
call :docker
call :railway
goto end

:end
echo.
echo 🎉 Deployment completed!
echo 📋 Don't forget to:
echo    - Set up your environment variables on the platform
echo    - Configure your domain (if needed)
echo    - Set up monitoring and logging
pause
