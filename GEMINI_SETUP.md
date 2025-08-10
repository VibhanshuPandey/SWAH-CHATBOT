# 🚀 Switching to Gemini API

## Overview
This guide will help you switch from Azure AI Foundation to Google's Gemini API for the SWAH AI Assistant.

## 🔑 Getting Your Gemini API Key

1. **Go to Google AI Studio**
   - Visit: https://makersuite.google.com/app/apikey
   - Sign in with your Google account

2. **Create API Key**
   - Click "Create API Key"
   - Copy the generated API key (starts with "AIza...")

3. **Set Up Environment Variables**
   - Create or update your `.env` file:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

## 🔧 Configuration Changes

### Option 1: Use Environment Variables (Recommended)
1. Add your Gemini API key to `.env`:
   ```
   GEMINI_API_KEY=AIzaSyYourActualKeyHere
   ```

2. Update `backend/services/openai.js`:
   ```javascript
   constructor() {
     this.apiKey = process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';
     // ... rest of the code
   }
   ```

### Option 2: Hardcode for Testing
1. Replace the API key in `backend/services/openai.js`:
   ```javascript
   constructor() {
     this.apiKey = 'AIzaSyYourActualKeyHere'; // Your actual Gemini API key
     // ... rest of the code
   }
   ```

## 🧪 Testing the Setup

1. **Test Gemini API Connection**:
   ```bash
   npm run test-gemini
   ```

2. **Start the Server**:
   ```bash
   npm start
   ```

3. **Test the Chat**:
   - Open: http://localhost:3000/widget/widget.html
   - Try asking questions like:
     - "What is basmati rice?"
     - "How do I cook perfect rice?"
     - "Tell me about rice nutrition"

## ✅ Expected Results

- **API Test**: Should show "Gemini API connection successful!"
- **Chat Responses**: Should provide intelligent, varied responses for any rice-related questions
- **No More Empty Responses**: Gemini should generate content instead of returning empty responses

## 🔄 Key Differences from Azure AI Foundation

| Feature | Azure AI Foundation | Gemini API |
|---------|-------------------|------------|
| **API Format** | OpenAI-compatible | Google's format |
| **Response Structure** | `choices[0].message.content` | `candidates[0].content.parts[0].text` |
| **Authentication** | `api-key` header | URL parameter `?key=` |
| **Model** | `gpt-5-mini` | `gemini-pro` |
| **Reliability** | Often returns empty responses | More consistent responses |

## 🎯 Benefits of Gemini API

1. **Better Response Quality**: More consistent and detailed responses
2. **No Empty Responses**: Rarely returns empty content
3. **Faster Processing**: Generally faster response times
4. **Better Context Understanding**: Improved understanding of rice-related queries
5. **Free Tier**: Generous free usage limits

## 🚨 Troubleshooting

### Common Issues:

1. **"API key not configured"**
   - Make sure you've replaced `YOUR_GEMINI_API_KEY_HERE` with your actual key

2. **"HTTP 400: Bad Request"**
   - Check if your API key is correct
   - Verify the request format

3. **"HTTP 403: Forbidden"**
   - Ensure your API key has proper permissions
   - Check if you've enabled the Gemini API in Google Cloud Console

4. **"HTTP 429: Rate Limit"**
   - Too many requests, wait a moment and try again

### Getting Help:
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Google AI Studio](https://makersuite.google.com/)
- [API Key Management](https://makersuite.google.com/app/apikey)

## 🎉 Success!

Once configured, your SWAH AI Assistant will:
- Answer any rice-related questions intelligently
- Provide varied, context-aware responses
- Work reliably without empty responses
- Handle complex queries about cooking, nutrition, storage, etc.

Happy coding! 🍚✨
