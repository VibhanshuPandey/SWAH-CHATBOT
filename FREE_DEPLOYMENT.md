# 🆓 Free Deployment Guide - SWAH AI Assistant

This guide will help you deploy your SWAH AI Assistant to **FREE** platforms.

## 🎯 Recommended: Railway (Easiest & Most Generous)

### Step 1: Sign Up
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (free)
3. You get $5 credit monthly (enough for small apps)

### Step 2: Deploy
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize and deploy
railway init
railway up
```

### Step 3: Set Environment Variables
1. Go to your Railway dashboard
2. Click on your project
3. Go to Variables tab
4. Add these variables:
   ```
   AZURE_OPENAI_ENDPOINT=your_endpoint
   AZURE_OPENAI_DEPLOYMENT=your_deployment
   AZURE_OPENAI_API_KEY=your_api_key
   AZURE_OPENAI_API_VERSION=2024-02-15-preview
   ```

## 🚀 Alternative: Render (Reliable & Simple)

### Step 1: Sign Up
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Free tier: 750 hours/month

### Step 2: Deploy
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name**: `swah-ai-assistant`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node backend/app.js`

### Step 3: Set Environment Variables
Add these in the Environment Variables section:
```
AZURE_OPENAI_ENDPOINT=your_endpoint
AZURE_OPENAI_DEPLOYMENT=your_deployment
AZURE_OPENAI_API_KEY=your_api_key
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```

## ⚡ Alternative: Vercel (Fastest)

### Step 1: Sign Up
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Free tier: Unlimited deployments

### Step 2: Deploy
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Step 3: Set Environment Variables
1. Go to Vercel dashboard
2. Project Settings → Environment Variables
3. Add your Azure OpenAI credentials

## 🌐 Alternative: Netlify (Good for Frontend)

### Step 1: Sign Up
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Free tier: 100GB bandwidth

### Step 2: Deploy
1. Click "New site from Git"
2. Connect your repository
3. Build settings:
   - **Build command**: `npm install`
   - **Publish directory**: `.`

### Step 3: Set Environment Variables
1. Site Settings → Environment Variables
2. Add your Azure OpenAI credentials

## 📊 Platform Comparison (Free Tiers)

| Platform | Free Tier | Ease | Performance | Best For |
|----------|-----------|------|-------------|----------|
| **Railway** | $5 credit/month | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Beginners, MVPs |
| **Render** | 750 hours/month | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Reliable apps |
| **Vercel** | Unlimited | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Fast deployment |
| **Netlify** | 100GB bandwidth | ⭐⭐⭐⭐ | ⭐⭐⭐ | Frontend-heavy |

## 🚀 Quick Deploy Script

Run this to deploy to Railway (recommended):

```bash
# Make sure you have Node.js installed
node --version

# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

## 🔧 Environment Setup

Before deploying, make sure your `.env` file has your Azure OpenAI credentials:

```bash
# Copy from example
copy env.example .env

# Edit .env file with your actual credentials
notepad .env
```

## ✅ Post-Deployment Checklist

After deployment:

1. **Test your app**:
   - Health check: `https://your-app.railway.app/health`
   - API test: `https://your-app.railway.app/api/test`
   - Widget: `https://your-app.railway.app/widget/widget.html`

2. **Set up monitoring** (optional):
   - UptimeRobot (free): Monitor your app
   - Google Analytics (free): Track usage

3. **Custom domain** (optional):
   - Most platforms allow custom domains
   - Usually free for basic domains

## 🚨 Troubleshooting

### Common Issues:

**1. Environment Variables Not Set**
- Check your platform's dashboard
- Make sure all variables are set correctly

**2. Build Failures**
- Check the build logs in your platform dashboard
- Make sure all dependencies are in `package.json`

**3. API Key Issues**
- Verify your Azure OpenAI credentials
- Check if the deployment name is correct

**4. Port Issues**
- Most platforms set `PORT` automatically
- Your app should use `process.env.PORT`

## 💡 Tips for Free Tiers

1. **Railway**: Monitor your usage in the dashboard
2. **Render**: App sleeps after 15 min inactivity (wakes up on request)
3. **Vercel**: Great for development and testing
4. **Netlify**: Best for static sites with some backend functions

## 🎉 Success!

Once deployed, your SWAH AI Assistant will be available at:
- **Railway**: `https://your-app-name.railway.app`
- **Render**: `https://your-app-name.onrender.com`
- **Vercel**: `https://your-app-name.vercel.app`
- **Netlify**: `https://your-app-name.netlify.app`

## 🔄 Next Steps

1. **Integrate with your website** using the widget
2. **Test all features** thoroughly
3. **Monitor performance** and usage
4. **Scale up** if needed (most platforms have affordable paid plans)

---

**Need help?** Check the platform's documentation or create an issue in your repository.
