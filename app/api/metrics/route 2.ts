import { NextRequest, NextResponse } from 'next/server';
import { getUsersDatabase } from '@/lib/mockDb';
import type { Metrics, MetricsHistory } from '@/types';

function calculateMetrics(): Metrics {
  const users = getUsersDatabase();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

  // Calculate user metrics
  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.status === 'active').length;
  const newUsersToday = users.filter((u) => {
    const joinDate = new Date(u.joinDate);
    return joinDate >= today;
  }).length;
  const newUsersWeek = users.filter((u) => {
    const joinDate = new Date(u.joinDate);
    return joinDate >= weekAgo;
  }).length;

  // Generate random but realistic metrics
  const cpuUsage = Math.floor(Math.random() * 30 + 20); // 20-50%
  const memoryUsage = Math.floor(Math.random() * 20 + 60); // 60-80%
  const storageUsage = Math.floor(Math.random() * 15 + 45); // 45-60%

  // System health based on metrics
  let systemHealth: 'good' | 'warning' | 'critical' = 'good';
  if (cpuUsage > 80 || memoryUsage > 90 || storageUsage > 85) {
    systemHealth = 'critical';
  } else if (cpuUsage > 60 || memoryUsage > 75 || storageUsage > 70) {
    systemHealth = 'warning';
  }

  return {
    totalUsers,
    activeUsers,
    newUsersToday,
    newUsersWeek,
    totalRevenue: Math.floor(Math.random() * 50000 + 250000), // $250k-$300k
    activeProjects: Math.floor(Math.random() * 20 + 30), // 30-50
    completedTasks: Math.floor(Math.random() * 200 + 800), // 800-1000
    pendingTasks: Math.floor(Math.random() * 100 + 50), // 50-150
    systemHealth,
    cpuUsage,
    memoryUsage,
    storageUsage,
    timestamp: new Date().toISOString(),
  };
}

function generateMetricsHistory(hours: number = 24): MetricsHistory[] {
  const history: MetricsHistory[] = [];
  const now = new Date();

  for (let i = hours - 1; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    history.push({
      timestamp: timestamp.toISOString(),
      activeUsers: Math.floor(Math.random() * 500 + 200), // 200-700
      requests: Math.floor(Math.random() * 5000 + 10000), // 10k-15k
      responseTime: Math.floor(Math.random() * 100 + 50), // 50-150ms
    });
  }

  return history;
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const includeHistory = searchParams.get('history') === 'true';
    const historyHours = parseInt(searchParams.get('hours') || '24');

    const metrics = calculateMetrics();

    if (includeHistory) {
      const history = generateMetricsHistory(historyHours);
      return NextResponse.json({
        ...metrics,
        history,
      });
    }

    return NextResponse.json(metrics);
  } catch (error) {
    console.error('Metrics API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch metrics' },
      { status: 500 }
    );
  }
}

// POST endpoint to simulate real-time metric updates
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // In a real app, you would save this to a database
    // For now, just return the calculated metrics
    const metrics = calculateMetrics();
    
    return NextResponse.json({
      success: true,
      metrics,
    });
  } catch (error) {
    console.error('Metrics update error:', error);
    return NextResponse.json(
      { error: 'Failed to update metrics' },
      { status: 500 }
    );
  }
}
