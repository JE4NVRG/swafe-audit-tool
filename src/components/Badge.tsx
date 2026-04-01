import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info" | "critical" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({ children, variant = "default", size = "md", className }: BadgeProps) {
  const baseStyles = "inline-flex items-center font-medium rounded-full transition-colors";

  const variantStyles = {
    default: "bg-secondary-100 text-secondary-700 dark:bg-secondary-700 dark:text-secondary-300",
    success: "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400",
    warning: "bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400",
    error: "bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-400",
    info: "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400",
    critical: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    outline: "border border-secondary-300 text-secondary-700 dark:border-secondary-600 dark:text-secondary-300",
  };

  const sizeStyles = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
  };

  return (
    <span className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: "pending" | "in_progress" | "completed" | "archived" }) {
  const variantMap = {
    pending: "warning",
    in_progress: "info",
    completed: "success",
    archived: "default",
  } as const;

  const labelMap = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
    archived: "Archived",
  } as const;

  return (
    <Badge variant={variantMap[status]} size="sm">
      {labelMap[status]}
    </Badge>
  );
}

export function PriorityBadge({ priority }: { priority: "low" | "medium" | "high" | "critical" }) {
  const variantMap = {
    low: "default",
    medium: "info",
    high: "warning",
    critical: "error",
  } as const;

  const labelMap = {
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
  } as const;

  return (
    <Badge variant={variantMap[priority]} size="sm">
      {labelMap[priority]}
    </Badge>
  );
}

export function SeverityBadge({ severity }: { severity: "low" | "medium" | "high" | "critical" }) {
  const variantMap = {
    low: "default",
    medium: "warning",
    high: "error",
    critical: "critical",
  } as const;

  const labelMap = {
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
  } as const;

  return (
    <Badge variant={variantMap[severity]} size="sm">
      {labelMap[severity]}
    </Badge>
  );
}
