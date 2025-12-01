"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { UsersTable } from "@/components/UsersTable";

export default function ViewerDashboard() {
  return (
    <DashboardLayout title="Viewer Dashboard" requiredRole="viewer">
      <div className="space-y-6">
        {/* Stats Card */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Available Reports
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">
                    12
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Viewer Content */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Users Directory
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            View user information with read-only access. Browse and filter
            users.
          </p>
          <UsersTable initialPageSize={50} enableRowSelection={false} />
        </div>

        {/* Reports List */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Reports
          </h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                Monthly Sales Report
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Generated on Nov 20, 2025
              </p>
            </div>
            <div className="border-l-4 border-green-500 dark:border-green-400 pl-4 py-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                User Activity Analysis
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Generated on Nov 18, 2025
              </p>
            </div>
            <div className="border-l-4 border-purple-500 dark:border-purple-400 pl-4 py-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                Performance Metrics
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Generated on Nov 15, 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
