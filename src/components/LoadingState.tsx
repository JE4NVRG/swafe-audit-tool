import { Loader2 } from "lucide-react";
import { Card } from "./Card";

interface LoadingStateProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

export function LoadingState({ message = "Loading...", size = "md" }: LoadingStateProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  const messageSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 animate-pulse-slow">
      <Loader2 className={`${sizeClasses[size]} animate-spin text-primary-500`} />
      <p className={`mt-4 ${messageSizeClasses[size]} text-secondary-600 dark:text-secondary-400}`}>
        {message}
      </p>
    </div>
  );
}

export function LoadingSkeleton({ height = "h-4", width = "w-full", count = 1 }: { height?: string; width?: string; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`${height} ${width} bg-secondary-200 dark:bg-secondary-700 rounded animate-pulse`}
        />
      ))}
    </>
  );
}

export function LoadingCard({ rows = 3 }: { rows?: number }) {
  return (
    <Card padding="lg">
      <div className="space-y-4">
        <div className="h-6 bg-secondary-200 dark:bg-secondary-700 rounded w-1/3 animate-pulse" />
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 bg-secondary-200 dark:bg-secondary-700 rounded w-full animate-pulse" />
            <div className="h-4 bg-secondary-200 dark:bg-secondary-700 rounded w-5/6 animate-pulse" />
          </div>
        ))}
      </div>
    </Card>
  );
}
