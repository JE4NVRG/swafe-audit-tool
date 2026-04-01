"use client";

import { useState } from "react";
import { Search, Filter, AlertTriangle, CheckCircle, Clock, XCircle, TrendingUp, BarChart3, PieChart, Activity, FolderOpen } from "lucide-react";
import { Header } from "@/components/Header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge, SeverityBadge } from "@/components/Badge";
import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { DataTable } from "@/components/DataTable";
import { seedFindings, seedAudits } from "@/lib/seed-data";

const statusIcons = {
  open: AlertTriangle,
  in_progress: Clock,
  resolved: CheckCircle,
  accepted: XCircle,
};

const statusColors = {
  open: "text-yellow-600",
  in_progress: "text-blue-600",
  resolved: "text-green-600",
  accepted: "text-secondary-600",
};

export default function FindingsPage() {
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredFindings = seedFindings.filter((finding) => {
    const matchesSearch = finding.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      finding.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === "all" || finding.severity === severityFilter;
    const matchesStatus = statusFilter === "all" || finding.status === statusFilter;
    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const stats = {
    total: seedFindings.length,
    open: seedFindings.filter((f) => f.status === "open").length,
    inProgress: seedFindings.filter((f) => f.status === "in_progress").length,
    resolved: seedFindings.filter((f) => f.status === "resolved").length,
  };

  const severityStats = {
    critical: seedFindings.filter((f) => f.severity === "critical").length,
    high: seedFindings.filter((f) => f.severity === "high").length,
    medium: seedFindings.filter((f) => f.severity === "medium").length,
    low: seedFindings.filter((f) => f.severity === "low").length,
  };

  const getAuditTitle = (auditId: string) => {
    return seedAudits.find((a) => a.id === auditId)?.title || "Unknown Audit";
  };

  // Define columns for the data table
  const columns = [
    {
      key: "title",
      header: "Title",
      render: (finding: any) => (
        <div className="font-medium text-secondary-900 dark:text-white">
          {finding.title}
        </div>
      )
    },
    {
      key: "severity",
      header: "Severity",
      render: (finding: any) => (
        <SeverityBadge severity={finding.severity} />
      )
    },
    {
      key: "status",
      header: "Status",
      render: (finding: any) => (
        <Badge 
          variant={finding.status === "resolved" ? "success" : finding.status === "in_progress" ? "info" : "warning"}
          size="sm"
        >
          {finding.status.replace("_", " ")}
        </Badge>
      )
    },
    {
      key: "auditId",
      header: "Audit",
      render: (finding: any) => (
        <Badge variant="default" size="sm">{getAuditTitle(finding.auditId)}</Badge>
      )
    },
    {
      key: "createdAt",
      header: "Created",
      render: (finding: any) => (
        <div className="text-sm text-secondary-500 dark:text-secondary-400">
          {new Date(finding.createdAt).toLocaleDateString()}
        </div>
      )
    },
    {
      key: "actions",
      header: "",
      render: (finding: any) => (
        <Button variant="ghost" size="sm">
          <AlertTriangle className="h-5 w-5" />
        </Button>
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
              Findings
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Track and remediate security findings
            </p>
          </div>
          <Button className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Add Finding
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="enhanced-card bg-gradient-to-br from-white to-secondary-50 dark:from-secondary-800 dark:to-secondary-900 border-0 shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="text-3xl font-bold text-secondary-900 dark:text-white mb-1">{stats.total}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Total Findings</div>
            </CardContent>
          </Card>
          <Card className="enhanced-card bg-gradient-to-br from-white to-secondary-50 dark:from-secondary-800 dark:to-secondary-900 border-0 shadow-sm hover:shadow-md transition-all duration-300">
            <CardContent className="flex flex-col items-center text-center py-6">
              <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.open}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Open</div>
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
              <div className="text-3xl font-bold text-green-600 mb-1">{stats.resolved}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Resolved</div>
            </CardContent>
          </Card>
        </div>

        {/* Severity Breakdown */}
        <Card className="glass-effect mb-8 border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-6 w-6 text-primary-600" />
                  Severity Breakdown
                </CardTitle>
                <CardDescription>Distribution of findings by severity level</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30 transition-all duration-300 hover:shadow-md">
                <div className="text-3xl font-bold text-red-600 mb-1">{severityStats.critical}</div>
                <div className="text-sm text-red-700 dark:text-red-400 font-medium">Critical</div>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-100 dark:border-orange-900/30 transition-all duration-300 hover:shadow-md">
                <div className="text-3xl font-bold text-orange-600 mb-1">{severityStats.high}</div>
                <div className="text-sm text-orange-700 dark:text-orange-400 font-medium">High</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-100 dark:border-yellow-900/30 transition-all duration-300 hover:shadow-md">
                <div className="text-3xl font-bold text-yellow-600 mb-1">{severityStats.medium}</div>
                <div className="text-sm text-yellow-700 dark:text-yellow-400 font-medium">Medium</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-100 dark:border-green-900/30 transition-all duration-300 hover:shadow-md">
                <div className="text-3xl font-bold text-green-600 mb-1">{severityStats.low}</div>
                <div className="text-sm text-green-700 dark:text-green-400 font-medium">Low</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="glass-effect mb-6 border-0 shadow-sm">
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input
                  type="text"
                  placeholder="Search findings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="modern-input pl-10"
                />
              </div>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="modern-input"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="modern-input"
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="accepted">Accepted</option>
              </select>
              <Button variant="outline" size="sm" className="border-2 border-secondary-300 dark:border-secondary-600 text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Findings List */}
        {loading ? (
          <LoadingState message="Loading findings..." size="lg" />
        ) : filteredFindings.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No findings found"
            description={searchTerm ? "Try adjusting your search or filters" : "No findings match your criteria"}
          />
        ) : (
          <DataTable 
            data={filteredFindings} 
            columns={columns} 
          />
        )}
      </main>
    </div>
  );
}