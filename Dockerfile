# Use the official Node.js runtime as the base image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Create data directory for sessions
RUN mkdir -p backend/data

# Expose the port the app runs on
EXPOSE 3000

# Define the command to run the application
CMD ["node", "backend/app.js"]
