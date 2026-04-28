import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load .env variables BEFORE using them
dotenv.config();

// Mock support for `__dirname` in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import TrustFlow SDK as documented
import { TrustFlow } from 'trustflow-sdk';
import { trustFlowMiddleware } from 'trustflow-sdk/express';

const app = express();
const PORT = process.env.PORT || 8080;

console.log('Initializing TrustFlow...');
console.log(`  API Key: ${process.env.TRUSTFLOW_API_KEY ? process.env.TRUSTFLOW_API_KEY.substring(0, 16) + '...' : 'NOT SET'}`);

// Initialize TrustFlow Client
const tp = new TrustFlow({
  apiKey: process.env.TRUSTFLOW_API_KEY,
  endpoint: process.env.TRUSTFLOW_ENDPOINT,
});

// Apply TrustFlow Middleware — auto-captures every HTTP request
app.use(trustFlowMiddleware({
  apiKey: process.env.TRUSTFLOW_API_KEY,
  endpoint: process.env.TRUSTFLOW_ENDPOINT,
}));

// Serve static files from the Vite build output (dist/)
app.use(express.static(path.join(__dirname, 'dist')));

// Handle Single Page Application (SPA) routing
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
