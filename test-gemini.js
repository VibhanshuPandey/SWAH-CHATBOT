require('dotenv').config();
const https = require('https');

async function makeGeminiRequest(apiKey, data) {
  return new Promise((resolve, reject) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const urlObj = new URL(url);
    
    const postData = JSON.stringify(data);
    
    const options = {
      hostname: urlObj.hostname,
      port: 443,
      path: urlObj.pathname + urlObj.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsedData = JSON.parse(responseData);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(parsedData);
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${parsedData.error?.message || responseData}`));
          }
        } catch (error) {
          reject(new Error(`Failed to parse response: ${responseData}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(postData);
    req.end();
  });
}

async function testGeminiConnection() {
  console.log('🔍 Testing Gemini API Connection...\n');
  
  // Check environment variables
  console.log('📋 Environment Variables:');
  console.log(`API Key: ${process.env.GEMINI_API_KEY ? '✅ SET' : '❌ NOT SET'}`);
  console.log(`API Key (first 10 chars): ${process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.substring(0, 10) + '...' : 'NOT SET'}`);
  console.log(`API Key length: ${process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0}`);
  console.log('');
  
  // Validate required variables
  if (!process.env.GEMINI_API_KEY) {
    console.log('❌ Missing required environment variables!');
    console.log('Please check your .env file contains:');
    console.log('- GEMINI_API_KEY');
    console.log('');
    console.log('🔧 Testing with hardcoded values...');
    
    // Use hardcoded values for testing
    const testApiKey = 'AIzaSyDTDRLv0N5CVxSloIZyl8tF1TVQr-aplm0'; // Your actual Gemini API key
    
    console.log(`Hardcoded API Key length: ${testApiKey.length}`);
    console.log('');
    
    try {
      const requestData = {
        contents: [
          {
            parts: [
              {
                text: 'Hello! Please respond with "Gemini API connection successful!"'
              }
            ]
          }
        ],
        generationConfig: {
          maxOutputTokens: 100,
          temperature: 0.7
        }
      };
      
      const response = await makeGeminiRequest(testApiKey, requestData);
      
      console.log('✅ Hardcoded API test successful!');
      console.log('Response:', JSON.stringify(response, null, 2));
      return true;
      
    } catch (error) {
      console.log('❌ Hardcoded API test failed!');
      console.log(`Error: ${error.message}`);
      return false;
    }
  }
  
  try {
    console.log('🔧 Initializing Gemini API client...');
    
    // Test API connection with a simple prompt
    console.log('🚀 Testing API connection...');
    const testPrompt = "Hello! Please respond with 'Gemini API connection successful!' if you can see this message.";
    
    const requestData = {
      contents: [
        {
          parts: [
            {
              text: testPrompt
            }
          ]
        }
      ],
      generationConfig: {
        maxOutputTokens: 100,
        temperature: 0.7
      }
    };
    
    const response = await makeGeminiRequest(process.env.GEMINI_API_KEY, requestData);
    
    if (response.candidates && response.candidates[0] && response.candidates[0].content) {
      const aiResponse = response.candidates[0].content.parts[0].text;
      console.log('✅ API Connection Successful!');
      console.log(`🤖 Response: ${aiResponse}`);
      console.log('');
      console.log('🎉 Gemini API is working correctly!');
      console.log('You can now start the server with: npm start');
      return true;
    } else {
      throw new Error('Invalid response format from Gemini API');
    }
    
  } catch (error) {
    console.log('❌ API Connection Failed!');
    console.log(`Error: ${error.message}`);
    console.log('');
    
    if (error.message.includes('400')) {
      console.log('🔑 Bad Request Error:');
      console.log('- Check if your API key is correct');
      console.log('- Verify the request format');
    } else if (error.message.includes('403')) {
      console.log('🔑 Forbidden Error:');
      console.log('- Check if your API key has proper permissions');
      console.log('- Verify the API key is valid');
    } else if (error.message.includes('429')) {
      console.log('⏱️ Rate Limit Error:');
      console.log('- Too many requests, try again later');
    } else {
      console.log('🔧 General Error:');
      console.log('- Check your network connection');
      console.log('- Verify all environment variables are set correctly');
    }
    
    return false;
  }
}

// Run the test
testGeminiConnection()
  .then(success => {
    process.exit(success ? 0 : 1);
  })
  .catch(error => {
    console.error('Unexpected error:', error);
    process.exit(1);
  });
