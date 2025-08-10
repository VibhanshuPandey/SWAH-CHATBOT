# 🚀 SWAH AI Assistant

A Gemini-powered AI assistant for SWAH premium rice products, helping customers find the right products and make informed purchasing decisions.

## ✨ Features

- **AI-Powered Chat**: Intelligent responses using Google's Gemini API
- **Product Knowledge**: Comprehensive information about SWAH rice products
- **Recipe Suggestions**: Cooking tips and recipe recommendations
- **Sales Support**: Help customers choose the right products
- **Easy Deployment**: Ready for Railway deployment

## 🛠️ Tech Stack

- **Backend**: Node.js + Express
- **AI**: Google Gemini API
- **Deployment**: Railway
- **Frontend**: HTML/CSS/JavaScript

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/VibhanshuPandey/SWAH-CHATBOT.git
   cd SWAH-CHATBOT
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` and add your Gemini API key:
   ```env
   PORT=3000
   GEMINI_API_KEY=your_gemini_api_key_here
   SESSION_STORE_PATH=backend/data/sessions.json
   ```

4. **Test the connection**
   ```bash
   npm test
   ```

5. **Start the server**
   ```bash
   npm start
   ```

## 🌐 API Endpoints

- `GET /` - Main landing page
- `GET /health` - Health check
- `GET /api/test` - Test Gemini API connection
- `POST /api/chat` - Chat with the AI assistant
- `GET /widget/widget.html` - Embeddable widget

## 🚂 Deploy to Railway

1. **Push to GitHub** (if not already done)
2. **Go to [Railway](https://railway.app)**
3. **Create new project** → "Deploy from GitHub repo"
4. **Select your repository**
5. **Add environment variables**:
   - `NODE_ENV=production`
   - `PORT=3000`
   - `GEMINI_API_KEY=your_actual_api_key`
   - `SESSION_STORE_PATH=backend/data/sessions.json`
6. **Deploy!** 🎉

## 📱 Widget Integration

Embed the SWAH AI Assistant on any website:

```html
<iframe src="https://your-app.railway.app/widget/widget.html" 
        width="400" height="600" 
        frameborder="0">
</iframe>
```

## 🧪 Testing

Test the Gemini API connection:
```bash
npm test
```

Test the server locally:
```bash
npm run dev
```

## 📁 Project Structure

```
SWAH_AI/
├── backend/
│   ├── app.js              # Main server file
│   ├── routes/             # API routes
│   ├── services/           # AI and business logic
│   └── data/              # Knowledge base and sessions
├── widget/                # Embeddable widget
├── netlify/               # Netlify functions (alternative deployment)
├── railway.json           # Railway configuration
├── package.json           # Dependencies and scripts
└── env.example           # Environment variables template
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 3000) |
| `GEMINI_API_KEY` | Your Gemini API key | Yes |
| `SESSION_STORE_PATH` | Session storage file | No |

### Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to your `.env` file

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- **Documentation**: Check the `RAILWAY_DEPLOYMENT.md` for detailed deployment instructions
- **Issues**: Create an issue on GitHub
- **Email**: Contact the SWAH AI team

---

**Built with ❤️ for SWAH premium rice products**
