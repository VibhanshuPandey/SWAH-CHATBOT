exports.handler = async (event, context) => {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    },
    body: JSON.stringify({
      status: 'success',
      message: 'SWAH AI Assistant is working on Netlify!',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'production',
      event: {
        path: event.path,
        method: event.httpMethod
      }
    })
  };
};
