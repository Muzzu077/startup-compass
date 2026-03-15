import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load .env variables BEFORE using them
dotenv.config();

// Mock support for `__dirname` in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import ThreatPulse SDK as documented
import { ThreatPulse } from 'threatpulse-sdk';
import { threatPulseMiddleware } from 'threatpulse-sdk/express';

const app = express();
const PORT = process.env.PORT || 8080;

console.log('Initializing ThreatPulse...');
console.log(`  API Key: ${process.env.THREATPULSE_API_KEY ? process.env.THREATPULSE_API_KEY.substring(0, 16) + '...' : 'NOT SET'}`);
console.log(`  Endpoint: ${process.env.THREATPULSE_ENDPOINT || 'http://localhost:8000 (default)'}`);

// Initialize ThreatPulse Client
const tp = new ThreatPulse({
  apiKey: process.env.THREATPULSE_API_KEY,
  endpoint: process.env.THREATPULSE_ENDPOINT || 'http://localhost:8000',
});

// Apply ThreatPulse Middleware — auto-captures every HTTP request
app.use(threatPulseMiddleware({
  apiKey: process.env.THREATPULSE_API_KEY,
  endpoint: process.env.THREATPULSE_ENDPOINT || 'http://localhost:8000',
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
