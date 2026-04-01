"use client";

import { useState } from "react";
import { BarChart3, Download, Calendar, FileText, TrendingUp, Shield } from "lucide-react";
import { Header } from "@/components/Header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { seedAudits, seedFindings, calculateAuditStats } from "@/lib/seed-data";

const reports = [
  {
    id: "1",
    title: "Executive Security Summary",
    description: "High-level overview of security posture for leadership",
    type: "Executive",
    icon: BarChart3,
    format: "PDF",
  },
  {
    id: "2",
    title: "Detailed Findings Report",
    description: "Comprehensive list of all findings with remediation steps",
    type: "Technical",
    icon: FileText,
    format: "PDF",
  },
  {
    id: "3",
    title: "Compliance Status Report",
    description: "Current compliance status across all frameworks",
    type: "Compliance",
    icon: Shield,
    format: "PDF",
  },
  {
    id: "4",
    title: "Audit Trends Analysis",
    description: "Historical trends and metrics over time",
    type: "Analytics",
    icon: TrendingUp,
    format: "PDF",
  },
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("30");
  const stats = calculateAuditStats(seedAudits, seedFindings);

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-950">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-2">
              Reports
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              Generate and download security reports
            </p>
          </div>
        </div>

        {/* Summary Stats */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Security Overview</CardTitle>
                <CardDescription>Current security posture summary</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-secondary-400" />
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="input py-2 px-3 text-sm"
                >
                  <option value="7">Last 7 days</option>
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 90 days</option>
                  <option value="365">Last year</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <div className="text-3xl font-bold text-primary-600 mb-1">{stats.totalAudits}</div>
                <div className="text-sm text-primary-700 dark:text-primary-400">Total Audits</div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-1">{stats.completedAudits}</div>
                <div className="text-sm text-green-700 dark:text-green-400">Completed</div>
              </div>
              <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="text-3xl font-bold text-red-600 mb-1">{stats.criticalFindings + stats.highFindings}</div>
                <div className="text-sm text-red-700 dark:text-red-400">Critical/High</div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {stats.completedAudits > 0 ? Math.round((stats.completedAudits / stats.totalAudits) * 100) : 0}%
                </div>
                <div className="text-sm text-blue-700 dark:text-blue-400">Completion Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Findings by Severity Chart Placeholder */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Findings by Severity</CardTitle>
            <CardDescription>Distribution of findings across severity levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-center gap-4 pb-4">
              {Object.entries({
                Critical: stats.criticalFindings,
                High: stats.highFindings,
                Medium: stats.mediumFindings,
                Low: stats.lowFindings,
              }).map(([severity, count]) => {
                const maxCount = Math.max(stats.criticalFindings, stats.highFindings, stats.mediumFindings, stats.lowFindings, 1);
                const height = (count / maxCount) * 100;
                const colors: Record<string, string> = {
                  Critical: "bg-red-500",
                  High: "bg-orange-500",
                  Medium: "bg-yellow-500",
                  Low: "bg-green-500",
                };
                return (
                  <div key={severity} className="flex flex-col items-center gap-2">
                    <div className="text-sm font-semibold text-secondary-600 dark:text-secondary-400">{count}</div>
                    <div
                      className={`w-16 ${colors[severity]} rounded-t-lg transition-all duration-500`}
                      style={{ height: `${Math.max(height, 4)}%` }}
                    ></div>
                    <div className="text-xs text-secondary-500 dark:text-secondary-400">{severity}</div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Available Reports */}
        <div className="mb-8">
          <h2 className="text-2xl font-heading font-bold text-secondary-900 dark:text-white mb-4">
            Available Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reports.map((report) => (
              <Card key={report.id} hover>
                <CardHeader>
                  <div className="h-12 w-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4">
                    <report.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <CardTitle>{report.title}</CardTitle>
                  <CardDescription>{report.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="info" size="sm">{report.type}</Badge>
                    <Badge variant="default" size="sm">{report.format}</Badge>
                  </div>
                  <Button className="w-full" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Audit Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Audit Activity</CardTitle>
            <CardDescription>Latest updates from your audits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {seedAudits.slice(0, 5).map((audit, index) => (
                <div key={audit.id} className="flex items-center gap-4 pb-4 border-b border-secondary-200 dark:border-secondary-700 last:border-0 last:pb-0">
                  <div className={`h-2 w-2 rounded-full ${
                    audit.status === "completed" ? "bg-green-500" :
                    audit.status === "in_progress" ? "bg-blue-500" :
                    "bg-yellow-500"
                  }`}></div>
                  <div className="flex-1">
                    <div className="font-medium text-secondary-900 dark:text-white">{audit.title}</div>
                    <div className="text-sm text-secondary-500 dark:text-secondary-400">
                      {audit.status === "completed" ? "Completed" : audit.status === "in_progress" ? "In Progress" : "Pending"} • {audit.findings} findings
                    </div>
                  </div>
                  <Badge variant="default" size="sm">{audit.category}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
