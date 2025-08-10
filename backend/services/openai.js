const https = require('https');

class GeminiService {
  constructor() {
    // Use environment variables or fallback to hardcoded values
    this.apiKey = process.env.GEMINI_API_KEY || 'AIzaSyDTDRLv0N5CVxSloIZyl8tF1TVQr-aplm0';
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
    
    console.log('Using Gemini API configuration');
    console.log('API Key configured:', !!this.apiKey);
    console.log('Base URL:', this.baseUrl);
  }

  async makeRequest(data) {
    return new Promise((resolve, reject) => {
      const url = `${this.baseUrl}?key=${this.apiKey}`;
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

  async getChatCompletion(prompt) {
    try {
      if (!this.apiKey || this.apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
        throw new Error('Gemini API key not configured. Please update the API key in the constructor.');
      }

      console.log('Using Gemini API');
      console.log('Base URL:', this.baseUrl);
      
      const requestData = {
        contents: [
          {
            parts: [
              {
                                 text: `You are the SWAH AI Sales Assistant, a friendly and knowledgeable sales representative for SWAH premium rice products. Your primary goal is to help customers find the right products and guide them toward making a purchase.

IMPORTANT: Keep responses SHORT and CONCISE (1-2 sentences maximum). Be direct and helpful without being verbose.

SWAH Product Line:
- SWAH Basmati Rice (Premium long-grain aromatic rice)
- SWAH Jasmine Rice (Fragrant Thai-style rice)
- SWAH Brown Rice (Nutritious whole grain option)
- SWAH Wild Rice Blend (Premium mixed rice variety)

Be warm, professional, and sales-oriented. Keep responses brief and actionable.

User question: ${prompt}`
              }
            ]
          }
        ],
        generationConfig: {
          maxOutputTokens: 500,
          temperature: 0.7,
          topP: 0.8,
          topK: 40
        }
      };

      const response = await this.makeRequest(requestData);
      
      console.log('Gemini API response:', JSON.stringify(response, null, 2));
      
      if (response.candidates && response.candidates[0] && response.candidates[0].content) {
        const content = response.candidates[0].content.parts[0].text;
        console.log('AI Response content:', content);
        return content;
      } else {
        console.log('Invalid response format:', response);
        throw new Error('Invalid response format from Gemini API');
      }
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error(`Gemini API error: ${error.message}`);
    }
  }
}

module.exports = GeminiService;
