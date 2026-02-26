# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package files first (to leverage Docker cache)
COPY package*.json ./
# Copy the rest of the app
COPY . .

# Install dependencies
RUN npm install


# Start the app
CMD ["node", "server.js"]