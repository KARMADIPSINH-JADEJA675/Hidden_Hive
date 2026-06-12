// config.js
// This file determines where the frontend should send its API requests.
// When running locally on port 5500, it talks to localhost:3000.
// When deployed to Vercel, it talks to your Render backend.

const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

// Replace the fallback URL below with your actual Render URL after deploying your backend.
const API_BASE_URL = isLocal ? 'http://localhost:3000' : 'https://your-backend-app-name.onrender.com';

window.API_BASE_URL = API_BASE_URL;
