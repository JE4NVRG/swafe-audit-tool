"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, Filter, Calendar, User, ChevronRight, MoreHorizontal, FolderOpen } from "lucide-react";
import { Header } from "@/components/Header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge, StatusBadge, PriorityBadge } from "@/components/Badge";
import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { DataTable } from "@/components/DataTable";
import { seedAudits } from "@/lib/seed-data";
import { formatDate } from "@/lib/utils";

export default function AuditsPage() {
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredAudits = seedAudits.filter((audit) => {
    const matchesSearch = audit.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      audit.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || audit.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: seedAudits.length,
    pending: seedAudits.filter((a) => a.status === "pending").length,
    inProgress: seedAudits.filter((a) => a.status === "in_progress").length,
    completed: seedAudits.filter((a) => a.status === "completed").length,
  };

  // Define columns for the data table
  const columns = [
    {
      key: "title",
      header: "Title",
      render: (audit: any) => (
        <div className="font-medium text-secondary-900 dark:text-white">
          {audit.title}
        </div>
      )
    },
    {
      key: "category",
      header: "Category",
      render: (audit: any) => (
        <Badge variant="info" size="sm">{audit.category}</Badge>
      )
    },
    {
      key: "status",
      header: "Status",
      render: (audit: any) => (
        <StatusBadge status={audit.status} />
      )
    },
    {
      key: "priority",
      header: "Priority",
      render: (audit: any) => (
        <PriorityBadge priority={audit.priority} />
      )
    },
    {
      key: "findings",
      header: "Findings",
      render: (audit: any) => (
        <Badge variant="default" size="sm">{audit.findings} findings</Badge>
      )
    },
    {
      key: "createdAt",
      header: "Created",
      render: (audit: any) => (
        <div className="text-sm text-secondary-500 dark:text-secondary-400">
          {formatDate(audit.createdAt)}
        </div>
      )
    },
    {
      key: "actions",
      header: "",
      render: (audit: any) => (
        <Link href={`/audits/${audit.id}`}>
          <Button variant="ghost" size="sm">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </Link>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 to-white dark:from-secondary-950 dark:to-secondary-900">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-2">
              Audits
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Manage and track all your security audits
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
            <Plus className="h-5 w-5 mr-2" />
            New Audit
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="enhanced-card bg-gradient-to-br from-white to-secondary-50 dark:from-secondary-800 dark:to-secondary-900 border-0 shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="text-3xl font-bold text-secondary-900 dark:text-white mb-1">{stats.total}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Total Audits</div>
            </CardContent>
          </Card>
          <Card className="enhanced-card bg-gradient-to-br from-white to-secondary-50 dark:from-secondary-800 dark:to-secondary-900 border-0 shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.pending}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Pending</div>
            </CardContent>
          </Card>
          <Card className="enhanced-card bg-gradient-to-br from-white to-secondary-50 dark:from-secondary-800 dark:to-secondary-900 border-0 shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="text-3xl font-bold text-blue-600 mb-1">{stats.inProgress}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">In Progress</div>
            </CardContent>
          </Card>
          <Card className="enhanced-card bg-gradient-to-br from-white to-secondary-50 dark:from-secondary-800 dark:to-secondary-900 border-0 shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="text-3xl font-bold text-green-600 mb-1">{stats.completed}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Completed</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="glass-effect mb-6 border-0 shadow-sm">
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input
                  type="text"
                  placeholder="Search audits..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="modern-input pl-10"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="modern-input"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
                <Button variant="outline" size="sm" className="border-2 border-secondary-300 dark:border-secondary-600 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audits List */}
        {loading ? (
          <LoadingState message="Loading audits..." size="lg" />
        ) : filteredAudits.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No audits found"
            description={searchTerm ? "Try adjusting your search or filters" : "Get started by creating your first audit"}
          />
        ) : (
          <DataTable 
            data={filteredAudits} 
            columns={columns} 
          />
        )}
      </main>
    </div>
  );
}