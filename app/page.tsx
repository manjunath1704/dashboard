"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="text-center space-y-8 p-8">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Role-Based Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Secure authentication with role-based access control
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/login"
            className="inline-block px-8 py-3 text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            Sign In
          </Link>

          <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-md mx-auto">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Features:
            </h2>
            <ul className="text-left space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-center">
                <span className="mr-2 text-green-500 dark:text-green-400">
                  ✓
                </span>
                JWT-based authentication
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500 dark:text-green-400">
                  ✓
                </span>
                Role-based access control (Admin, Manager, Viewer)
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500 dark:text-green-400">
                  ✓
                </span>
                Protected routes with middleware
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500 dark:text-green-400">
                  ✓
                </span>
                Zustand state management
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500 dark:text-green-400">
                  ✓
                </span>
                Dark/Light theme support
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
