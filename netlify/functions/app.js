const express = require('express');
const serverless = require('serverless-http');
const bodyParser = require('body-parser');

// Import your existing routes and services
const chatRoutes = require('../../backend/routes/chat');
const twilioWebhook = require('../../backend/twilio-webhook');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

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
    const GeminiService = require('../../backend/services/openai');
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

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'SWAH AI Assistant API',
    endpoints: {
      health: '/health',
      test: '/api/test',
      chat: '/api/chat',
      widget: '/widget/widget.html'
    }
  });
});

// Export the serverless function
module.exports.handler = serverless(app);
