'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export interface RealtimeMetrics {
  timestamp: number;
  cpu: number;
  memory: number;
  requestsPerSec: number;
  activeUsers: number;
  responseTime: number;
  errorRate: number;
}

interface UseWebSocketReturn {
  metrics: RealtimeMetrics | null;
  isConnected: boolean;
  error: string | null;
}

export function useWebSocket(url: string): UseWebSocketReturn {
  const [metrics, setMetrics] = useState<RealtimeMetrics | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 5;

  const connect = useCallback(() => {
    // Don't connect if URL is empty or we've exceeded max attempts
    if (!url || reconnectAttemptsRef.current >= maxReconnectAttempts) {
      return;
    }

    // Don't reconnect if already connected
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      const ws = new WebSocket(url);

      ws.onopen = () => {
        console.log('✅ WebSocket connected - Real-time metrics enabled');
        setIsConnected(true);
        setError(null);
        reconnectAttemptsRef.current = 0; // Reset attempts on successful connection
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type === 'metrics') {
            setMetrics(message.data);
          }
        } catch (err) {
          console.error('Failed to parse WebSocket message:', err);
        }
      };

      ws.onerror = (event) => {
        // Silently handle connection errors during connection attempts
        // Only log if we were previously connected
        if (isConnected) {
          console.warn('WebSocket connection lost');
        }
        setError('WebSocket connection error');
      };

      ws.onclose = (event) => {
        setIsConnected(false);
        wsRef.current = null;

        // Only attempt to reconnect if not a normal closure and under max attempts
        if (event.code !== 1000 && reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current += 1;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current - 1), 10000);
          
          if (reconnectAttemptsRef.current === 1) {
            console.log('⚠️ WebSocket server not available - Using mock data fallback');
          }
          
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, delay);
        } else if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
          console.log('ℹ️ WebSocket unavailable - Displaying static data only. To enable real-time metrics, restart with: npm run dev');
          setError('Max reconnection attempts reached');
        }
      };

      wsRef.current = ws;
    } catch (err) {
      console.error('Failed to create WebSocket connection:', err);
      setError('Failed to connect to WebSocket server');
      setIsConnected(false);
    }
  }, [url]);

  useEffect(() => {
    // Only connect if we have a valid URL and we're in the browser
    if (url && typeof window !== 'undefined') {
      connect();
    }

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close(1000, 'Component unmounting');
        wsRef.current = null;
      }
    };
  }, [connect, url]);

  return { metrics, isConnected, error };
}
