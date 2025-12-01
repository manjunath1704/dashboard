"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { UsersTable } from "@/components/UsersTable";
import { UserData } from "@/types/api";

export default function AdminDashboard() {
  return (
    <DashboardLayout title="Admin Dashboard" requiredRole="admin">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Total Users
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">
                    1,234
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
                    Active Sessions
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">
                    567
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
                    System Health
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-green-600 dark:text-green-400">
                    Good
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Content */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            User Management
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Manage all users in the system. Full access to filtering, sorting,
            and selection.
          </p>
          <UsersTable
            initialPageSize={50}
            enableRowSelection={true}
            onRowSelectionChange={(selectedRows: UserData[]) => {
              console.log("Selected users:", selectedRows);
            }}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
