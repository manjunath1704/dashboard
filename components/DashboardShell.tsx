"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { TopNavbar } from "./TopNavbar";
import { Skeleton } from "./ui/skeleton";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, checkAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  // Listen for sidebar collapse state changes
  useEffect(() => {
    const handleCollapse = () => {
      const sidebar = document.querySelector("aside");
      if (sidebar) {
        setSidebarCollapsed(sidebar.classList.contains("w-16"));
      }
    };

    // Check initially
    handleCollapse();

    // Set up observer to watch for class changes
    const observer = new MutationObserver(handleCollapse);
    const sidebar = document.querySelector("aside");
    if (sidebar) {
      observer.observe(sidebar, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    return () => observer.disconnect();
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        {/* Sidebar Skeleton */}
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-card border-r">
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between border-b px-4">
              <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
            <nav className="flex-1 space-y-1 p-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg" />
              ))}
            </nav>
          </div>
        </aside>

        {/* Top Navbar Skeleton */}
        <header className="fixed top-0 left-64 right-0 z-30 h-16 bg-background border-b">
          <div className="flex h-full items-center justify-between px-6">
            <Skeleton className="h-10 w-96" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-10 w-10 rounded-md" />
              <Skeleton className="h-10 w-10 rounded-md" />
              <Skeleton className="h-10 w-32 rounded-md" />
            </div>
          </div>
        </header>

        {/* Main Content Skeleton */}
        <main className="ml-64 pt-16">
          <div className="container mx-auto p-6">
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-96" />
              <div className="grid gap-4 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-32 w-full" />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopNavbar sidebarCollapsed={sidebarCollapsed} />
      <main
        className={`transition-all duration-300 pt-16 ${
          sidebarCollapsed ? "ml-16" : "ml-64"
        }`}
      >
        <div className="container mx-auto p-6">{children}</div>
      </main>
    </div>
  );
}
