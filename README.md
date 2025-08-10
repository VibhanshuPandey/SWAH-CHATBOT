# SWAH AI Assistant MVP

A runnable MVP for the SWAH AI Assistant that can be embedded on the SWAH Shopify website and answer product & recipe queries.

## Features

- **Backend**: Node.js Express server with OpenAI integration
- **Knowledge Base**: Local markdown files for product and recipe information
- **Frontend Widget**: Embeddable chat interface
- **WhatsApp Integration**: Placeholder for Twilio webhook
- **Session Storage**: User conversation persistence

## Setup

### Quick Start (Windows)
Run the setup script:
```bash
setup.bat
```

### Manual Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   copy env.example .env
   ```
   Edit `.env` and add your Azure AI Foundation API key:
   ```
   AZURE_OPENAI_API_KEY=your_azure_api_key_here
   ```

3. **Test API connection:**
   ```bash
   npm run test-api
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Test the widget:**
   Open `http://localhost:3000/widget/widget.html` in your browser

## Testing

- **Health Check:** `http://localhost:3000/health`
- **API Test:** `http://localhost:3000/api/test`
- **Widget Test:** `http://localhost:3000/widget/widget.html`

## API Endpoints

- `POST /api/chat` - Main chat endpoint
- `POST /api/twilio-webhook` - WhatsApp webhook (placeholder)

## Project Structure

```
swah-ai-mvp/
├─ README.md
├─ package.json
├─ .env.example
├─ backend/
│  ├─ app.js
│  ├─ routes/chat.js
│  ├─ services/openai.js
│  ├─ services/kb.js
│  ├─ services/store.js
│  ├─ twilio-webhook.js
│  └─ data/
│     ├─ kb/
│     │  ├─ basmati.md
│     │  └─ recipes.md
│     └─ sessions.json
└─ widget/
   ├─ swah-widget.js
   └─ widget.html
```

## Usage

The widget can be embedded on any website by including the `swah-widget.js` script and initializing the chat interface.
