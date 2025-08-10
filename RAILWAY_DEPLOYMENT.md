# 🚂 Railway Deployment Guide for SWAH AI Assistant

## 📋 Prerequisites

1. **GitHub Account** - Your code must be on GitHub
2. **Railway Account** - Sign up at [railway.app](https://railway.app)
3. **Git** - For pushing code to GitHub

## 🚀 Step-by-Step Deployment

### Step 1: Push Code to GitHub

First, let's push your code to GitHub:

```bash
# Add all files
git add .

# Commit changes
git commit -m "Add Railway deployment configuration"

# Create GitHub repository (if not exists)
# Go to github.com and create a new repository named "swah-ai-assistant"

# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/swah-ai-assistant.git

# Push to GitHub
git push -u origin master
```

### Step 2: Deploy on Railway

#### Option A: Deploy via Railway Dashboard (Recommended)

1. **Go to Railway Dashboard**
   - Visit [railway.app](https://railway.app)
   - Sign in with your GitHub account

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `swah-ai-assistant` repository

3. **Configure Environment Variables**
   - Go to your project settings
   - Click "Variables" tab
   - Add these environment variables:

```env
NODE_ENV=production
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
SESSION_STORE_PATH=backend/data/sessions.json
```

4. **Deploy**
   - Railway will automatically detect it's a Node.js project
   - It will install dependencies and start the server
   - Your app will be live in a few minutes!

#### Option B: Deploy via Railway CLI

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Deploy**
   ```bash
   railway up
   ```

### Step 3: Configure Custom Domain (Optional)

1. Go to your Railway project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## 🔧 Environment Variables

Make sure to set these in Railway dashboard:

| Variable | Value | Description |
|----------|-------|-------------|
| `NODE_ENV` | `production` | Environment mode |
| `PORT` | `3000` | Server port |
| `GEMINI_API_KEY` | `your_gemini_api_key_here` | Your Gemini API key |
| `SESSION_STORE_PATH` | `backend/data/sessions.json` | Session storage path |

## 🧪 Testing Your Deployment

Once deployed, test these endpoints:

- **Health Check**: `https://your-app.railway.app/health`
- **API Test**: `https://your-app.railway.app/api/test`
- **Chat API**: `https://your-app.railway.app/api/chat`
- **Widget**: `https://your-app.railway.app/widget/widget.html`

## 📊 Monitoring

Railway provides:
- **Real-time logs** - View in dashboard
- **Metrics** - CPU, memory, network usage
- **Health checks** - Automatic monitoring
- **Auto-restart** - On failures

## 🔄 Continuous Deployment

Railway automatically:
- Deploys on every push to master
- Runs health checks
- Restarts on failures
- Scales based on traffic

## 💰 Pricing

- **Free Tier**: $5 credit monthly
- **Pay-as-you-go**: After free tier
- **Very cost-effective** for small to medium apps

## 🆘 Troubleshooting

### Common Issues:

1. **Build Fails**
   - Check `package.json` has correct start script
   - Verify all dependencies are listed

2. **App Won't Start**
   - Check logs in Railway dashboard
   - Verify environment variables are set

3. **API Errors**
   - Ensure `GEMINI_API_KEY` is set correctly
   - Check API key permissions

### Get Help:
- Railway Docs: [docs.railway.app](https://docs.railway.app)
- Railway Discord: [discord.gg/railway](https://discord.gg/railway)

## 🎉 Success!

Your SWAH AI Assistant is now live on Railway! 

**Next Steps:**
1. Test all endpoints
2. Set up monitoring
3. Configure custom domain (optional)
4. Share your live URL!

---

**Railway Advantages:**
✅ **Simple deployment** - Just connect GitHub repo  
✅ **Automatic scaling** - Handles traffic spikes  
✅ **Built-in monitoring** - Real-time logs and metrics  
✅ **Cost-effective** - Generous free tier  
✅ **Global CDN** - Fast worldwide access  
✅ **SSL included** - HTTPS by default
