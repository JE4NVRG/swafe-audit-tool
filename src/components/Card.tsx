import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  variant?: "default" | "elevated" | "glass";
}

export function Card({ children, className, hover = true, padding = "md", variant = "default" }: CardProps) {
  const paddingStyles = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const variantStyles = {
    default: "bg-white dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700",
    elevated: "bg-white dark:bg-secondary-800 shadow-card hover:shadow-card-hover",
    glass: "bg-white/30 dark:bg-secondary-800/30 backdrop-blur-lg border border-white/30 dark:border-secondary-700/30",
  };

  return (
    <div
      className={cn(
        variantStyles[variant],
        paddingStyles[padding],
        hover && variant !== "glass" && "hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-out",
        !hover && "transition-shadow duration-300",
        "rounded-xl",
        className
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn("mb-4 pb-4 border-b border-secondary-100 dark:border-secondary-700", className)}>
      {children}
    </div>
  );
}

interface CardTitleProps {
  children: ReactNode;
  className?: string;
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn("text-lg font-heading font-semibold text-secondary-900 dark:text-secondary-100", className)}>
      {children}
    </h3>
  );
}

interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn("text-sm text-secondary-600 dark:text-secondary-400 mt-1", className)}>
      {children}
    </p>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn("", className)}>
      {children}
    </div>
  );
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn("mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-700", className)}>
      {children}
    </div>
  );
}
