"use client";

import { DashboardShell } from "@/components/DashboardShell";
import { UsersTable } from "@/components/UsersTable";
import { UsersSkeleton } from "@/components/PageSkeletons";
import { UserData } from "@/types/api";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, UserPlus } from "lucide-react";

function UsersContent() {
  const searchParams = useSearchParams();
  const [selectedRows, setSelectedRows] = useState<UserData[]>([]);

  const handleExport = () => {
    // Export logic would go here
    console.log(
      "Exporting users:",
      selectedRows.length > 0 ? selectedRows : "all users"
    );
    alert(
      `Exporting ${
        selectedRows.length > 0 ? selectedRows.length : "all"
      } users to CSV`
    );
  };

  const handleAddUser = () => {
    alert("Add user functionality would open a modal here");
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Users</h1>
            <p className="text-muted-foreground">
              Manage and view all users in your organization.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={handleAddUser}>
              <UserPlus className="mr-2 h-4 w-4" />
              Add User
            </Button>
          </div>
        </div>

        {/* Users Table */}
        <UsersTable
          initialPageSize={50}
          enableRowSelection={true}
          onRowSelectionChange={setSelectedRows}
        />

        {/* Selection Summary */}
        {selectedRows.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-card border rounded-lg shadow-lg p-4">
            <p className="text-sm font-medium">
              {selectedRows.length} user{selectedRows.length !== 1 ? "s" : ""}{" "}
              selected
            </p>
            <div className="mt-2 flex gap-2">
              <Button size="sm" variant="outline" onClick={handleExport}>
                Export Selected
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedRows([])}
              >
                Clear Selection
              </Button>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function UsersPage() {
  return (
    <Suspense
      fallback={
        <DashboardShell>
          <UsersSkeleton />
        </DashboardShell>
      }
    >
      <UsersContent />
    </Suspense>
  );
}
