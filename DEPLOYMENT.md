# SWAH AI Assistant - Deployment Guide

This guide will help you deploy your SWAH AI Assistant to various cloud platforms.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Git repository set up
- Environment variables configured (see `.env.example`)

### 1. Heroku Deployment (Recommended for beginners)

**Step 1: Install Heroku CLI**
```bash
# Windows
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# macOS
brew install heroku/brew/heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

**Step 2: Login to Heroku**
```bash
heroku login
```

**Step 3: Create and Deploy**
```bash
# Create a new Heroku app
heroku create swah-ai-assistant

# Set environment variables
heroku config:set AZURE_OPENAI_ENDPOINT=your_endpoint
heroku config:set AZURE_OPENAI_DEPLOYMENT=your_deployment
heroku config:set AZURE_OPENAI_API_KEY=your_api_key
heroku config:set AZURE_OPENAI_API_VERSION=2024-02-15-preview

# Deploy
git add .
git commit -m "Initial deployment"
git push heroku main

# Open the app
heroku open
```

### 2. Vercel Deployment (Fastest)

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
vercel --prod
```

**Step 3: Set Environment Variables**
- Go to your Vercel dashboard
- Navigate to Settings > Environment Variables
- Add your Azure OpenAI credentials

### 3. Docker Deployment

**Step 1: Build and Run**
```bash
# Build the image
docker build -t swah-ai-assistant .

# Run the container
docker run -p 3000:3000 --env-file .env swah-ai-assistant
```

**Step 2: Using Docker Compose**
```bash
docker-compose up -d
```

### 4. Railway Deployment

**Step 1: Install Railway CLI**
```bash
npm install -g @railway/cli
```

**Step 2: Deploy**
```bash
railway login
railway init
railway up
```

## 🔧 Environment Variables

Make sure to set these environment variables on your deployment platform:

```bash
PORT=3000
AZURE_OPENAI_ENDPOINT=your_azure_endpoint
AZURE_OPENAI_DEPLOYMENT=your_deployment_name
AZURE_OPENAI_API_KEY=your_api_key
AZURE_OPENAI_API_VERSION=2024-02-15-preview
SESSION_STORE_PATH=backend/data/sessions.json
```

## 📋 Platform Comparison

| Platform | Pros | Cons | Best For |
|----------|------|------|----------|
| **Heroku** | Easy setup, good free tier | Can be expensive at scale | Beginners, MVPs |
| **Vercel** | Very fast, great for frontend | Limited backend features | Full-stack apps |
| **Railway** | Simple, good pricing | Newer platform | Small to medium apps |
| **Docker** | Full control, portable | More complex setup | Production, scaling |

## 🛠️ Using the Deployment Script

We've created a convenient deployment script:

```bash
# Make it executable
chmod +x deploy.sh

# Run the script
./deploy.sh
```

The script will guide you through deployment options and handle the setup automatically.

## 🔍 Post-Deployment Checklist

- [ ] Test the health endpoint: `https://your-app.herokuapp.com/health`
- [ ] Test the API: `https://your-app.herokuapp.com/api/test`
- [ ] Test the widget: `https://your-app.herokuapp.com/widget/widget.html`
- [ ] Set up monitoring (optional)
- [ ] Configure custom domain (optional)
- [ ] Set up SSL certificate (usually automatic)

## 🚨 Troubleshooting

### Common Issues

**1. Environment Variables Not Set**
```bash
# Check if variables are set
heroku config
# or
vercel env ls
```

**2. Port Issues**
- Make sure your app listens on `process.env.PORT`
- Heroku and other platforms will set this automatically

**3. Build Failures**
```bash
# Check build logs
heroku logs --tail
# or
vercel logs
```

**4. API Key Issues**
- Ensure your Azure OpenAI API key is valid
- Check if the deployment name is correct
- Verify the endpoint URL

### Getting Help

- Check the platform's documentation
- Review the logs for error messages
- Test locally first with `npm start`

## 🔄 Continuous Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
        heroku_app_name: "your-app-name"
        heroku_email: "your-email@example.com"
```

## 📊 Monitoring and Analytics

Consider setting up:
- **Uptime monitoring**: UptimeRobot, Pingdom
- **Error tracking**: Sentry, LogRocket
- **Performance monitoring**: New Relic, DataDog
- **Analytics**: Google Analytics, Mixpanel

## 🔐 Security Best Practices

1. **Never commit API keys** to version control
2. **Use environment variables** for all sensitive data
3. **Enable HTTPS** (automatic on most platforms)
4. **Set up rate limiting** for your API endpoints
5. **Regular security updates** for dependencies

## 🎯 Next Steps

After successful deployment:

1. **Integrate with your website** using the widget
2. **Set up analytics** to track usage
3. **Monitor performance** and optimize
4. **Scale up** as needed
5. **Add more features** based on user feedback

---

**Need help?** Check the platform-specific documentation or create an issue in your repository.
