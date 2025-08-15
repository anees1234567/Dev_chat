# Use an official Node.js runtime as the base image (18 is stable and supports your dependencies)
FROM node:18


WORKDIR /app

# Copy package.json and package-lock.json (if exists) for dependency installation
COPY package*.json ./

# Install dependencies, including native dependencies like bcrypt
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port your Express app uses (default 3000, change if needed)
EXPOSE 3000

# Command to start the app
CMD ["node", "src/index.js"]