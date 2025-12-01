const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { WebSocketServer } = require('ws');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Generate mock real-time metrics
function generateMetrics() {
  const now = Date.now();
  const baseTime = Math.floor(now / 1000) * 1000;
  
  return {
    timestamp: baseTime,
    cpu: Math.random() * 100,
    memory: 60 + Math.random() * 30,
    requestsPerSec: Math.floor(Math.random() * 500) + 100,
    activeUsers: Math.floor(Math.random() * 1000) + 500,
    responseTime: Math.floor(Math.random() * 200) + 50,
    errorRate: Math.random() * 5,
  };
}

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  // Initialize WebSocket server
  const wss = new WebSocketServer({ server, path: '/api/ws' });

  wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    // Send initial metrics
    ws.send(JSON.stringify({
      type: 'metrics',
      data: generateMetrics(),
    }));

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  // Broadcast metrics to all connected clients every 2 seconds
  setInterval(() => {
    const metrics = generateMetrics();
    const message = JSON.stringify({
      type: 'metrics',
      data: metrics,
    });

    wss.clients.forEach((client) => {
      if (client.readyState === 1) { // WebSocket.OPEN
        client.send(message);
      }
    });
  }, 2000);

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
    console.log(`> WebSocket server running on ws://${hostname}:${port}/api/ws`);
  });
});
