"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/DashboardShell";
import { Card } from "@/components/ui/card";
import { DashboardSkeleton } from "@/components/PageSkeletons";
import { Metrics } from "@/types/api";
import { useWebSocket, RealtimeMetrics } from "@/hooks/useWebSocket";
import { MetricsChart, CpuMemoryChart } from "@/components/MetricsChart";
import {
  TrendingUp,
  Users,
  DollarSign,
  FolderKanban,
  CheckCircle2,
  Clock,
  Cpu,
  HardDrive,
  Activity,
  Wifi,
  WifiOff,
} from "lucide-react";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [metricsHistory, setMetricsHistory] = useState<RealtimeMetrics[]>([]);
  const [wsUrl, setWsUrl] = useState("");

  // Set WebSocket URL only on client side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const url = `ws://${window.location.hostname}:${
        window.location.port || 3000
      }/api/ws`;
      setWsUrl(url);
    }
  }, []);

  // WebSocket connection for real-time metrics
  const { metrics: realtimeMetrics, isConnected } = useWebSocket(wsUrl);

  // Store metrics history for charts (keep last 20 data points)
  useEffect(() => {
    if (realtimeMetrics) {
      setMetricsHistory((prev) => {
        const newHistory = [...prev, realtimeMetrics];
        return newHistory.slice(-20); // Keep only last 20 points
      });
    }
  }, [realtimeMetrics]);

  // Fallback: Generate mock data if WebSocket is not connected after 5 seconds
  useEffect(() => {
    if (!wsUrl) return;

    const timer = setTimeout(() => {
      if (!isConnected && metricsHistory.length === 0) {
        console.log("WebSocket not connected, using mock data fallback");
        // Generate initial mock data
        const mockData: RealtimeMetrics[] = [];
        const now = Date.now();
        for (let i = 0; i < 10; i++) {
          mockData.push({
            timestamp: now - (10 - i) * 2000,
            cpu: Math.random() * 100,
            memory: 60 + Math.random() * 30,
            requestsPerSec: Math.floor(Math.random() * 500) + 100,
            activeUsers: Math.floor(Math.random() * 1000) + 500,
            responseTime: Math.floor(Math.random() * 200) + 50,
            errorRate: Math.random() * 5,
          });
        }
        setMetricsHistory(mockData);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [wsUrl, isConnected, metricsHistory.length]);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch("/api/metrics");
        const data = await response.json();
        setMetrics(data);
      } catch (error) {
        console.error("Failed to fetch metrics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
    // Refresh every 30 seconds
    const interval = setInterval(fetchMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <DashboardShell>
        <DashboardSkeleton />
      </DashboardShell>
    );
  }

  const statCards = [
    {
      title: "Total Users",
      value: metrics?.totalUsers.toLocaleString() || "0",
      icon: Users,
      trend: "+12.5%",
      trendUp: true,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Active Users",
      value: metrics?.activeUsers.toLocaleString() || "0",
      icon: TrendingUp,
      trend: "+8.2%",
      trendUp: true,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "Total Revenue",
      value: `$${(metrics?.totalRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
      trend: "+23.1%",
      trendUp: true,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/20",
    },
    {
      title: "Active Projects",
      value: metrics?.activeProjects.toLocaleString() || "0",
      icon: FolderKanban,
      trend: "+5.4%",
      trendUp: true,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Completed Tasks",
      value: metrics?.completedTasks.toLocaleString() || "0",
      icon: CheckCircle2,
      trend: "+18.7%",
      trendUp: true,
      color: "text-cyan-600 dark:text-cyan-400",
      bgColor: "bg-cyan-100 dark:bg-cyan-900/20",
    },
    {
      title: "Pending Tasks",
      value: metrics?.pendingTasks.toLocaleString() || "0",
      icon: Clock,
      trend: "-3.2%",
      trendUp: false,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
    },
  ];

  const systemStats = [
    {
      label: "CPU Usage",
      value: `${metrics?.cpuUsage || 0}%`,
      icon: Cpu,
      color:
        metrics?.cpuUsage && metrics.cpuUsage > 80
          ? "text-red-600"
          : "text-green-600",
    },
    {
      label: "Memory Usage",
      value: `${metrics?.memoryUsage || 0}%`,
      icon: Activity,
      color:
        metrics?.memoryUsage && metrics.memoryUsage > 80
          ? "text-red-600"
          : "text-green-600",
    },
    {
      label: "Storage Usage",
      value: `${metrics?.storageUsage || 0}%`,
      icon: HardDrive,
      color:
        metrics?.storageUsage && metrics.storageUsage > 80
          ? "text-orange-600"
          : "text-green-600",
    },
  ];

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with your platform.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/20">
                <Wifi className="h-4 w-4 text-green-600 dark:text-green-400" />
                <span className="text-xs font-medium text-green-600 dark:text-green-400">
                  Live
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100 dark:bg-red-900/20">
                <WifiOff className="h-4 w-4 text-red-600 dark:text-red-400" />
                <span className="text-xs font-medium text-red-600 dark:text-red-400">
                  Offline
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Metrics Charts */}
        {metricsHistory.length > 0 && (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <CpuMemoryChart
                data={metricsHistory}
                title="CPU & Memory Usage"
              />
              <MetricsChart
                data={metricsHistory}
                title="Active Users"
                dataKey="activeUsers"
                type="area"
                color="#8b5cf6"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <MetricsChart
                data={metricsHistory}
                title="Requests/Sec"
                dataKey="requestsPerSec"
                type="bar"
                color="#3b82f6"
              />
              <MetricsChart
                data={metricsHistory}
                title="Response Time"
                dataKey="responseTime"
                type="line"
                color="#10b981"
                unit="ms"
              />
              <MetricsChart
                data={metricsHistory}
                title="Error Rate"
                dataKey="errorRate"
                type="area"
                color="#ef4444"
                unit="%"
              />
            </div>
          </>
        )}

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p
                      className={`text-xs font-medium ${
                        stat.trendUp ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.trend} from last month
                    </p>
                  </div>
                  <div className={`rounded-full p-3 ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats Row */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">
              New Users
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Today</span>
                <span className="text-sm font-semibold">
                  {metrics?.newUsersToday || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">This Week</span>
                <span className="text-sm font-semibold">
                  {metrics?.newUsersWeek || 0}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">
              System Health
            </h3>
            <div className="space-y-3">
              {systemStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                      <span className="text-sm">{stat.label}</span>
                    </div>
                    <span className={`text-sm font-semibold ${stat.color}`}>
                      {stat.value}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Status</span>
                <span
                  className={`text-sm font-semibold ${
                    metrics?.systemHealth === "good"
                      ? "text-green-600"
                      : metrics?.systemHealth === "warning"
                      ? "text-orange-600"
                      : "text-red-600"
                  }`}
                >
                  {metrics?.systemHealth?.toUpperCase() || "UNKNOWN"}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-4">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                Add New User
              </button>
              <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                Create Project
              </button>
              <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                Generate Report
              </button>
              <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                View Analytics
              </button>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              {
                user: "Sarah Johnson",
                action: "created a new project",
                project: "Website Redesign",
                time: "2 minutes ago",
              },
              {
                user: "Mike Chen",
                action: "completed task",
                project: "Mobile App",
                time: "15 minutes ago",
              },
              {
                user: "Emily Davis",
                action: "added new user",
                project: "Admin Panel",
                time: "1 hour ago",
              },
              {
                user: "John Smith",
                action: "updated settings",
                project: "System Configuration",
                time: "2 hours ago",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-start gap-4 pb-4 border-b last:border-b-0 last:pb-0"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                  {activity.user.charAt(0)}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{" "}
                    <span className="text-muted-foreground">
                      {activity.action}
                    </span>{" "}
                    <span className="font-medium">{activity.project}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
