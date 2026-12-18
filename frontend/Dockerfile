FROM node:24

# Goes to the app directory 
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install app dependencies
RUN npm ci

# Copy the entire react app
COPY . .

# Expose Vite's development port
EXPOSE 5173

ENV VITE_API_PROXY_TARGET=http://host.docker.internal:8080

# Run the app
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]