const express = require('express');
const router = express.Router();
const GeminiService = require('../services/openai');
const KB = require('../services/kb');
const Store = require('../services/store');

const gemini = new GeminiService();
const kb = new KB();
const store = new Store();

// Fallback response function
function getFallbackResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  // Greetings and introductions
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm your SWAH AI Sales Assistant. What type of rice are you looking for today?";
  }
  
  // Product recommendations
  if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('best')) {
    return "For Indian dishes, try SWAH Basmati Rice. For Thai cuisine, SWAH Jasmine Rice. What type of cuisine do you cook?";
  }
  
  // Pricing questions
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
    return "Our SWAH rice products are competitively priced. Which variety and size are you interested in?";
  }
  
  // Ordering questions
  if (lowerMessage.includes('order') || lowerMessage.includes('buy') || lowerMessage.includes('purchase')) {
    return "Order SWAH rice easily through our website. Which variety would you like to try?";
  }
  
  // Product questions
  if (lowerMessage.includes('basmati') && lowerMessage.includes('rice')) {
    return "SWAH Basmati Rice is perfect for biryani and Indian dishes. Would you like cooking instructions?";
  }
  
  if (lowerMessage.includes('jasmine') && lowerMessage.includes('rice')) {
    return "SWAH Jasmine Rice is ideal for Thai dishes. Would you like to try it?";
  }
  
  // Quality and benefits
  if (lowerMessage.includes('quality') || lowerMessage.includes('premium') || lowerMessage.includes('benefits')) {
    return "SWAH rice is premium quality with superior aroma and taste. What specific benefits interest you?";
  }
  
  // Cooking questions
  if (lowerMessage.includes('cook') || lowerMessage.includes('recipe') || lowerMessage.includes('how to')) {
    return "SWAH rice is easy to cook. Which variety would you like cooking instructions for?";
  }
  
  // Shipping and delivery
  if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery') || lowerMessage.includes('when')) {
    return "We offer fast shipping, typically 3-5 business days. What's your location?";
  }
  
  // Returns and customer service
  if (lowerMessage.includes('return') || lowerMessage.includes('refund') || lowerMessage.includes('problem')) {
    return "We offer easy returns and excellent customer service. What's your concern?";
  }
  
  // Default sales-focused response
  return "I can help you find the perfect SWAH rice product. What are you looking for?";
}

// POST /api/chat
router.post('/chat', async (req, res) => {
  try {
    const { userId, pageUrl, productId, message } = req.body;

    if (!message || !userId) {
      return res.status(400).json({ 
        error: 'Missing required fields: message and userId' 
      });
    }

    // Temporarily disable KB to test basic functionality
    const kbSnippets = [];
    const kbContent = '';
    
    // Build better prompt with context
    const prompt = `${message}`;

    // Get AI response
    console.log('Sending prompt to Gemini API:', prompt);
    let aiResponse;
    try {
      aiResponse = await gemini.getChatCompletion(prompt);
      console.log('Received response:', aiResponse);
      
      // Only use fallback if AI response is truly empty or failed
      if (!aiResponse || aiResponse.trim() === '') {
        console.log('AI returned empty response, using fallback');
        aiResponse = getFallbackResponse(message);
      } else {
        console.log('AI provided valid response');
      }
    } catch (error) {
      console.log('AI failed, using fallback response:', error.message);
      aiResponse = getFallbackResponse(message);
    }

    // Store conversation
    await store.saveMessage(userId, {
      timestamp: new Date().toISOString(),
      message,
      response: aiResponse,
      pageUrl,
      productId
    });

          res.json({
        success: true,
        response: aiResponse,
        kbSnippets: kbSnippets.length
      });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});



module.exports = router;
