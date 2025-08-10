const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const chatRoutes = require('./routes/chat');
const twilioWebhook = require('./twilio-webhook');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from widget directory
app.use('/widget', express.static(path.join(__dirname, '../widget')));

// Routes
app.use('/api', chatRoutes);
app.post('/api/twilio-webhook', twilioWebhook);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API test endpoint
app.get('/api/test', async (req, res) => {
  try {
    const GeminiService = require('./services/openai');
const gemini = new GeminiService();
    
    const testResponse = await gemini.getChatCompletion("Hello! Please respond with 'SWAH AI Gemini connection successful!'");
    
    res.json({
      success: true,
              message: 'Gemini API connection successful',
      response: testResponse,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`SWAH AI Assistant server running on port ${PORT}`);
  console.log(`Widget available at: http://localhost:${PORT}/widget/widget.html`);
});
