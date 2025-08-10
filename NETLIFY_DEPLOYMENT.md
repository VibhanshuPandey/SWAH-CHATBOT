# 🌐 Netlify Deployment Guide - SWAH AI Assistant

This guide will help you deploy your SWAH AI Assistant to Netlify for FREE!

## 🎯 Prerequisites

1. **GitHub Account** - Your code should be in a GitHub repository
2. **Netlify Account** - Sign up at [netlify.com](https://netlify.com) (free)
3. **Azure OpenAI Credentials** - Make sure you have your API keys ready

## 🚀 Step-by-Step Deployment

### Step 1: Prepare Your Repository

Make sure your code is pushed to GitHub with these files:
- ✅ `netlify.toml` (configuration)
- ✅ `netlify/functions/` (serverless functions)
- ✅ `package.json` (with serverless-http dependency)
- ✅ `index.html` (landing page)

### Step 2: Sign Up for Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up" and choose "Sign up with GitHub"
3. Authorize Netlify to access your GitHub account

### Step 3: Deploy Your Site

1. **In Netlify Dashboard:**
   - Click "New site from Git"
   - Choose "GitHub" as your Git provider
   - Select your SWAH AI repository

2. **Configure Build Settings:**
   - **Build command**: `npm install`
   - **Publish directory**: `.`
   - **Functions directory**: `netlify/functions`

3. **Click "Deploy site"**

### Step 4: Set Environment Variables

1. **In your Netlify dashboard:**
   - Go to Site Settings → Environment Variables
   - Add these variables:

```
AZURE_OPENAI_ENDPOINT=your_azure_endpoint
AZURE_OPENAI_DEPLOYMENT=your_deployment_name
AZURE_OPENAI_API_KEY=your_api_key
AZURE_OPENAI_API_VERSION=2024-02-15-preview
SESSION_STORE_PATH=backend/data/sessions.json
```

2. **Redeploy:**
   - Go to Deploys tab
   - Click "Trigger deploy" → "Deploy site"

## 🔧 Quick Deploy with Netlify CLI

Alternatively, you can deploy using the command line:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

## ✅ Testing Your Deployment

After deployment, test these endpoints:

1. **Landing Page**: `https://your-site.netlify.app/`
2. **Health Check**: `https://your-site.netlify.app/health`
3. **API Test**: `https://your-site.netlify.app/api/test`
4. **Widget**: `https://your-site.netlify.app/widget/widget.html`

## 🔗 Integration

To integrate the widget into your website, add this script:

```html
<script src="https://your-site.netlify.app/widget/swah-widget.js"></script>
```

## 🚨 Troubleshooting

### Common Issues:

**1. Build Failures**
- Check the build logs in Netlify dashboard
- Make sure all dependencies are in `package.json`
- Verify Node.js version compatibility

**2. Function Errors**
- Check function logs in Netlify dashboard
- Ensure environment variables are set correctly
- Verify file paths in serverless functions

**3. API Key Issues**
- Double-check your Azure OpenAI credentials
- Make sure the deployment name is correct
- Verify the endpoint URL

**4. CORS Issues**
- Functions include CORS headers
- If issues persist, check browser console

### Getting Help:

1. **Netlify Dashboard**: Check build logs and function logs
2. **Netlify Docs**: [docs.netlify.com](https://docs.netlify.com)
3. **Community**: [community.netlify.com](https://community.netlify.com)

## 💡 Netlify Free Tier Limits

- **Bandwidth**: 100GB/month
- **Function Invocations**: 125,000/month
- **Build Minutes**: 300 minutes/month
- **Sites**: Unlimited
- **Custom Domains**: Yes

## 🎉 Success!

Your SWAH AI Assistant is now live at:
`https://your-site-name.netlify.app`

## 🔄 Next Steps

1. **Test all features** thoroughly
2. **Set up a custom domain** (optional)
3. **Monitor usage** in Netlify dashboard
4. **Set up analytics** (Google Analytics, etc.)
5. **Scale up** if needed (Netlify has affordable paid plans)

## 📊 Monitoring

- **Netlify Analytics**: Built-in analytics in dashboard
- **Function Logs**: Monitor serverless function performance
- **Build Logs**: Track deployment success/failures

---

**Need help?** Check the Netlify documentation or create an issue in your repository.
