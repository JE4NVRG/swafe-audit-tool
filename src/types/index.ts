export interface Audit {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed" | "archived";
  priority: "low" | "medium" | "high" | "critical";
  category: string;
  findings: number;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Finding {
  id: string;
  auditId: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  status: "open" | "in_progress" | "resolved" | "accepted";
  recommendation: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditStats {
  totalAudits: number;
  completedAudits: number;
  pendingAudits: number;
  totalFindings: number;
  criticalFindings: number;
  highFindings: number;
  mediumFindings: number;
  lowFindings: number;
}

export type AuditStatus = Audit["status"];
export type AuditPriority = Audit["priority"];
export type FindingSeverity = Finding["severity"];
export type FindingStatus = Finding["status"];
