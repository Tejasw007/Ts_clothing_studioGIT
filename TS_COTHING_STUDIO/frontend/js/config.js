// Configuration for API endpoints
const config = {
  // Change this to your deployed backend URL when ready
  API_BASE_URL: 'https://ts-clothing-backend.onrender.com',
  // For local development, use: 'http://localhost:5000'
  
  // Helper function to get full API URL
  getApiUrl: (endpoint) => {
    return `${config.API_BASE_URL}${endpoint}`;
  }
};

// For local development, uncomment the line below:
// config.API_BASE_URL = 'http://localhost:5000'; 