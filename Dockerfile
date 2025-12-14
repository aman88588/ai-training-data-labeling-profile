# Base image with Node.js
FROM node:18

# Install Python & system dependencies
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    ffmpeg \
    libsm6 \
    libxext6 \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy backend files
COPY backend/package.json backend/package-lock.json ./
RUN npm install

# Copy backend source
COPY backend .

# Copy python folder
COPY python ./python

# Install Python dependencies
RUN pip3 install mediapipe opencv-python

# Expose backend port
EXPOSE 5000

# Start server
CMD ["npm", "start"]
