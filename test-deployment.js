const express = require('express');
const serverless = require('serverless-http');

// Simple test app
const app = express();

app.use(express.json());

// Test endpoint
app.get('/test', (req, res) => {
  res.json({
    status: 'success',
    message: 'SWAH AI Assistant with Gemini API is working!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'SWAH AI Assistant',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'SWAH AI Assistant API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      test: '/test'
    }
  });
});

// Export for serverless
module.exports.handler = serverless(app);

// For local testing
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 SWAH AI Assistant test server running on port ${PORT}`);
    console.log(`📋 Test endpoints:`);
    console.log(`   - Health: http://localhost:${PORT}/health`);
    console.log(`   - Test: http://localhost:${PORT}/test`);
    console.log(`   - Root: http://localhost:${PORT}/`);
  });
}
