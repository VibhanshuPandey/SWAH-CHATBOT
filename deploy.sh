#!/bin/bash

# SWAH AI Assistant Deployment Script
# This script helps deploy the application to various platforms

set -e

echo "🚀 SWAH AI Assistant Deployment Script"
echo "======================================"

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create one from env.example"
    exit 1
fi

# Function to deploy to Heroku
deploy_heroku() {
    echo "📦 Deploying to Heroku..."
    
    # Check if Heroku CLI is installed
    if ! command -v heroku &> /dev/null; then
        echo "❌ Heroku CLI not found. Please install it first."
        echo "   Visit: https://devcenter.heroku.com/articles/heroku-cli"
        exit 1
    fi
    
    # Create Heroku app if it doesn't exist
    if ! heroku apps:info &> /dev/null; then
        heroku create swah-ai-assistant-$(date +%s)
    fi
    
    # Set environment variables
    heroku config:set $(cat .env | grep -v '^#' | xargs)
    
    # Deploy
    git add .
    git commit -m "Deploy to Heroku"
    git push heroku main
    
    echo "✅ Deployed to Heroku!"
    echo "🌐 Your app is available at: $(heroku info -s | grep web_url | cut -d= -f2)"
}

# Function to deploy to Vercel
deploy_vercel() {
    echo "📦 Deploying to Vercel..."
    
    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
        echo "❌ Vercel CLI not found. Please install it first."
        echo "   npm install -g vercel"
        exit 1
    fi
    
    # Deploy
    vercel --prod
    
    echo "✅ Deployed to Vercel!"
}

# Function to deploy with Docker
deploy_docker() {
    echo "🐳 Deploying with Docker..."
    
    # Build and run with docker-compose
    docker-compose up -d --build
    
    echo "✅ Deployed with Docker!"
    echo "🌐 Your app is available at: http://localhost:3000"
}

# Function to deploy to Railway
deploy_railway() {
    echo "🚂 Deploying to Railway..."
    
    # Check if Railway CLI is installed
    if ! command -v railway &> /dev/null; then
        echo "❌ Railway CLI not found. Please install it first."
        echo "   npm install -g @railway/cli"
        exit 1
    fi
    
    # Deploy
    railway up
    
    echo "✅ Deployed to Railway!"
}

# Main menu
echo ""
echo "Choose deployment platform:"
echo "1) Heroku"
echo "2) Vercel"
echo "3) Docker (Local)"
echo "4) Railway"
echo "5) All platforms"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        deploy_heroku
        ;;
    2)
        deploy_vercel
        ;;
    3)
        deploy_docker
        ;;
    4)
        deploy_railway
        ;;
    5)
        echo "🔄 Deploying to all platforms..."
        deploy_heroku
        deploy_vercel
        deploy_docker
        deploy_railway
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment completed!"
echo "📋 Don't forget to:"
echo "   - Set up your environment variables on the platform"
echo "   - Configure your domain (if needed)"
echo "   - Set up monitoring and logging"
