import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.SERVER_PORT || 3010;

// Map routes to specific data files
const REGISTRY_MAP = {
  '/api/v1/registry/vite': path.join(__dirname, 'data', 'registry-vite.json'),
  '/api/v1/registry/rspack': path.join(__dirname, 'data', 'registry-rspack.json'),
};

const server = http.createServer((req, res) => {
  // 1. Setup Global Headers
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  // 2. Route Handling
  const targetFile = REGISTRY_MAP[req.url];

  if (targetFile && req.method === 'GET') {
    fs.readFile(targetFile, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: "Registry file missing or unreadable" }));
        return;
      }
      res.writeHead(200);
      res.end(data);
      console.log(`[GET] ${req.url} - Dispatched ${path.basename(targetFile)}`);
    });
  } else {
    // 3. Fallback / 404
    res.writeHead(404);
    res.end(JSON.stringify({ 
      error: "Route not found", 
      available_endpoints: Object.keys(REGISTRY_MAP) 
    }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Multi-Registry Service live on port ${PORT}`);
  console.log(`Available Routes:`, Object.keys(REGISTRY_MAP));
});