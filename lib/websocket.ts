import { WebSocket, WebSocketServer } from 'ws';

export interface RealtimeMetrics {
  timestamp: number;
  cpu: number;
  memory: number;
  requestsPerSec: number;
  activeUsers: number;
  responseTime: number;
  errorRate: number;
}

let wss: WebSocketServer | null = null;
let metricsInterval: NodeJS.Timeout | null = null;

// Generate mock real-time metrics
function generateMetrics(): RealtimeMetrics {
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

// Initialize WebSocket server
export function initWebSocketServer(server: any) {
  if (wss) return wss;

  wss = new WebSocketServer({ server, path: '/api/ws' });

  wss.on('connection', (ws: WebSocket) => {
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
  if (!metricsInterval) {
    metricsInterval = setInterval(() => {
      if (!wss) return;

      const metrics = generateMetrics();
      const message = JSON.stringify({
        type: 'metrics',
        data: metrics,
      });

      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(message);
        }
      });
    }, 2000);
  }

  return wss;
}

// Clean up WebSocket server
export function closeWebSocketServer() {
  if (metricsInterval) {
    clearInterval(metricsInterval);
    metricsInterval = null;
  }

  if (wss) {
    wss.close();
    wss = null;
  }
}

// Get WebSocket server instance
export function getWebSocketServer() {
  return wss;
}
