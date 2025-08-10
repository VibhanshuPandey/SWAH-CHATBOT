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
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'SWAH AI Assistant',
      environment: process.env.NODE_ENV || 'development'
    })
  };
};
