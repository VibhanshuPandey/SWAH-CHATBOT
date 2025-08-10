const express = require('express');
const serverless = require('serverless-http');
const chatRoutes = require('../../backend/routes/chat');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount chat routes
app.use('/', chatRoutes);

// Export the serverless function
module.exports.handler = serverless(app);
