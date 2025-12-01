'use client';

import { create } from 'zustand';

export interface RealtimeMetrics {
  timestamp: number;
  cpu: number;
  memory: number;
  requestsPerSec: number;
  activeUsers: number;
  responseTime: number;
  errorRate: number;
}

interface MetricsState {
  // Current metrics
  currentMetrics: RealtimeMetrics | null;
  setCurrentMetrics: (metrics: RealtimeMetrics) => void;

  // Metrics history (for charts)
  metricsHistory: RealtimeMetrics[];
  addMetricsToHistory: (metrics: RealtimeMetrics) => void;
  setMetricsHistory: (history: RealtimeMetrics[]) => void;
  clearMetricsHistory: () => void;

  // WebSocket connection state
  isConnected: boolean;
  setIsConnected: (connected: boolean) => void;

  // Error state
  error: string | null;
  setError: (error: string | null) => void;

  // History settings
  maxHistoryLength: number;
  setMaxHistoryLength: (length: number) => void;

  // Computed values
  getLatestMetric: (key: keyof RealtimeMetrics) => number | null;
  getAverageMetric: (key: keyof RealtimeMetrics) => number | null;
  getMetricTrend: (key: keyof RealtimeMetrics) => 'up' | 'down' | 'stable' | null;
}

export const useMetricsStore = create<MetricsState>((set, get) => ({
  // Current metrics
  currentMetrics: null,
  setCurrentMetrics: (metrics) => set({ currentMetrics: metrics }),

  // Metrics history
  metricsHistory: [],
  
  addMetricsToHistory: (metrics) =>
    set((state) => {
      const newHistory = [...state.metricsHistory, metrics];
      const trimmedHistory = newHistory.slice(-state.maxHistoryLength);
      return { metricsHistory: trimmedHistory };
    }),

  setMetricsHistory: (history) => set({ metricsHistory: history }),

  clearMetricsHistory: () => set({ metricsHistory: [] }),

  // WebSocket connection state
  isConnected: false,
  setIsConnected: (connected) => set({ isConnected: connected }),

  // Error state
  error: null,
  setError: (error) => set({ error }),

  // History settings
  maxHistoryLength: 20,
  setMaxHistoryLength: (length) => set({ maxHistoryLength: length }),

  // Computed values
  getLatestMetric: (key) => {
    const { currentMetrics } = get();
    if (!currentMetrics) return null;
    return currentMetrics[key] as number;
  },

  getAverageMetric: (key) => {
    const { metricsHistory } = get();
    if (metricsHistory.length === 0) return null;
    
    const sum = metricsHistory.reduce((acc, m) => acc + (m[key] as number), 0);
    return sum / metricsHistory.length;
  },

  getMetricTrend: (key) => {
    const { metricsHistory } = get();
    if (metricsHistory.length < 2) return null;

    const recent = metricsHistory.slice(-5);
    const firstHalf = recent.slice(0, Math.ceil(recent.length / 2));
    const secondHalf = recent.slice(Math.ceil(recent.length / 2));

    const avgFirst = firstHalf.reduce((acc, m) => acc + (m[key] as number), 0) / firstHalf.length;
    const avgSecond = secondHalf.reduce((acc, m) => acc + (m[key] as number), 0) / secondHalf.length;

    const difference = avgSecond - avgFirst;
    const threshold = avgFirst * 0.05; // 5% threshold

    if (Math.abs(difference) < threshold) return 'stable';
    return difference > 0 ? 'up' : 'down';
  },
}));
