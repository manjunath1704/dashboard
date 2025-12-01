"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { UsersTable } from "@/components/UsersTable";

export default function ManagerDashboard() {
  return (
    <DashboardLayout title="Manager Dashboard" requiredRole="manager">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Team Members
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">
                    24
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Active Projects
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">
                    8
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manager Content */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Team Members
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            View and manage your team members with filtering and sorting
            capabilities.
          </p>
          <UsersTable initialPageSize={50} enableRowSelection={true} />
        </div>
      </div>
    </DashboardLayout>
  );
}
