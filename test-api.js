require('dotenv').config();
const https = require('https');
const http = require('http');

async function makeAzureRequest(endpoint, apiKey, deployment, apiVersion, data) {
  return new Promise((resolve, reject) => {
    const url = `${endpoint}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const postData = JSON.stringify(data);
    
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': apiKey,
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = client.request(options, (res) => {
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

async function testAzureAIConnection() {
  console.log('🔍 Testing Azure AI Foundation Connection...\n');
  
  // Check environment variables
  console.log('📋 Environment Variables:');
  console.log(`Endpoint: ${process.env.AZURE_OPENAI_ENDPOINT || '❌ NOT SET'}`);
  console.log(`Deployment: ${process.env.AZURE_OPENAI_DEPLOYMENT || '❌ NOT SET'}`);
  console.log(`API Key: ${process.env.AZURE_OPENAI_API_KEY ? '✅ SET' : '❌ NOT SET'}`);
  console.log(`API Key (first 10 chars): ${process.env.AZURE_OPENAI_API_KEY ? process.env.AZURE_OPENAI_API_KEY.substring(0, 10) + '...' : 'NOT SET'}`);
  console.log(`API Key length: ${process.env.AZURE_OPENAI_API_KEY ? process.env.AZURE_OPENAI_API_KEY.length : 0}`);
  console.log(`API Key (last 10 chars): ${process.env.AZURE_OPENAI_API_KEY ? '...' + process.env.AZURE_OPENAI_API_KEY.substring(process.env.AZURE_OPENAI_API_KEY.length - 10) : 'NOT SET'}`);
  console.log(`API Version: ${process.env.AZURE_OPENAI_API_VERSION || '❌ NOT SET'}`);
  console.log('');
  
  // Validate required variables
  if (!process.env.AZURE_OPENAI_ENDPOINT || !process.env.AZURE_OPENAI_API_KEY || !process.env.AZURE_OPENAI_DEPLOYMENT) {
    console.log('❌ Missing required environment variables!');
    console.log('Please check your .env file contains:');
    console.log('- AZURE_OPENAI_ENDPOINT');
    console.log('- AZURE_OPENAI_API_KEY');
    console.log('- AZURE_OPENAI_DEPLOYMENT');
    console.log('');
    console.log('🔧 Testing with hardcoded values...');
    
    // Use hardcoded values for testing
    const testEndpoint = 'https://pandeyvibhanshu007-6732-resource.openai.azure.com';
    const testApiKey = 'ESZmPDVbiwi2Lr4998kLWOCAAnOhe77gHo2xBSQZLD8vsiJKm2xYJQQJ99BHACHYHv6XJ3w3AAAAACOGJHFQ';
    const testDeployment = 'gpt-5-mini';
    const testApiVersion = '2024-02-15-preview';
    
    console.log(`Hardcoded Endpoint: ${testEndpoint}`);
    console.log(`Hardcoded API Key length: ${testApiKey.length}`);
    console.log(`Hardcoded Deployment: ${testDeployment}`);
    console.log(`Hardcoded API Version: ${testApiVersion}`);
    console.log('');
    
    try {
      const requestData = {
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant. Please respond to user questions clearly and concisely.'
          },
          {
            role: 'user',
            content: 'Hello! Please respond with "SWAH AI Foundation connection successful!"'
          }
        ],
        max_completion_tokens: 500
      };
      
      const response = await makeAzureRequest(
        testEndpoint,
        testApiKey,
        testDeployment,
        testApiVersion,
        requestData
      );
      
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
    console.log('🔧 Initializing Azure AI Foundation client...');
    
    // Test API connection with a simple prompt
    console.log('🚀 Testing API connection...');
    const testPrompt = "Hello! Please respond with 'SWAH AI Foundation connection successful!' if you can see this message.";
    
    const requestData = {
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant. Please respond to user questions clearly and concisely.'
        },
        {
          role: 'user',
          content: testPrompt
        }
      ],
      max_completion_tokens: 500
    };
    
    const response = await makeAzureRequest(
      process.env.AZURE_OPENAI_ENDPOINT,
      process.env.AZURE_OPENAI_API_KEY,
      process.env.AZURE_OPENAI_DEPLOYMENT,
      process.env.AZURE_OPENAI_API_VERSION || '2024-02-15-preview',
      requestData
    );
    
    if (response.choices && response.choices[0] && response.choices[0].message) {
      const aiResponse = response.choices[0].message.content;
      console.log('✅ API Connection Successful!');
      console.log(`🤖 Response: ${aiResponse}`);
      console.log('');
      console.log('🎉 Azure AI Foundation is working correctly!');
      console.log('You can now start the server with: npm start');
      return true;
    } else {
      throw new Error('Invalid response format from Azure AI Foundation');
    }
    
  } catch (error) {
    console.log('❌ API Connection Failed!');
    console.log(`Error: ${error.message}`);
    console.log('');
    
    if (error.message.includes('401')) {
      console.log('🔑 Authentication Error:');
      console.log('- Check if your API key is correct');
      console.log('- Verify the API key has access to the deployment');
      console.log('- Ensure the deployment name is correct');
    } else if (error.message.includes('404')) {
      console.log('🔍 Not Found Error:');
      console.log('- Check if the endpoint URL is correct');
      console.log('- Verify the deployment name exists');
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
testAzureAIConnection()
  .then(success => {
    process.exit(success ? 0 : 1);
  })
  .catch(error => {
    console.error('Unexpected error:', error);
    process.exit(1);
  });
