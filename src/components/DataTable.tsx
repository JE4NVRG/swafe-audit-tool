"use client";

import { ReactNode, useState } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface Column<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  render?: (item: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  hoverEffect?: boolean;
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  onRowClick,
  emptyMessage = "No data available",
  hoverEffect = true,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    
    const aValue = a[sortKey as keyof T];
    const bValue = b[sortKey as keyof T];
    
    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const getSortIcon = (key: string) => {
    if (sortKey !== key) return <ChevronsUpDown className="h-4 w-4 ml-1" />;
    return sortDirection === "asc" ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />;
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-secondary-500 dark:text-secondary-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-secondary-200 dark:border-secondary-700 shadow-sm">
      <table className="w-full">
        <thead className="bg-secondary-50 dark:bg-secondary-800">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={cn(
                  "px-6 py-4 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider",
                  column.className,
                  column.sortable && "cursor-pointer hover:bg-secondary-100 dark:hover:bg-secondary-700"
                )}
                onClick={() => column.sortable && handleSort(String(column.key))}
              >
                <div className="flex items-center">
                  {column.header}
                  {column.sortable && getSortIcon(String(column.key))}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-secondary-900 divide-y divide-secondary-200 dark:divide-secondary-700">
          {sortedData.map((item) => (
            <tr
              key={item.id}
              className={cn(
                "transition-colors",
                onRowClick && "cursor-pointer",
                hoverEffect && "hover:bg-secondary-50 dark:hover:bg-secondary-800",
                onRowClick && hoverEffect && "hover:shadow-sm hover:rounded-md"
              )}
              onClick={() => onRowClick?.(item)}
            >
              {columns.map((column) => (
                <td 
                  key={String(column.key)} 
                  className={cn(
                    "px-6 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-secondary-100",
                    column.className
                  )}
                >
                  {column.render ? column.render(item) : String(item[column.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Enhanced table with mobile responsiveness
export function ResponsiveTable<T extends { id: string }>({
  data,
  columns,
  onRowClick,
  emptyMessage = "No data available",
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-secondary-500 dark:text-secondary-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-secondary-200 dark:border-secondary-700 shadow-sm md:hidden">
      <table className="w-full">
        <thead className="bg-secondary-50 dark:bg-secondary-800">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={cn(
                  "px-4 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider",
                  column.className
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-secondary-900 divide-y divide-secondary-200 dark:divide-secondary-700">
          {data.map((item) => (
            <tr
              key={item.id}
              className={cn(
                "transition-colors",
                onRowClick && "cursor-pointer hover:bg-secondary-50 dark:hover:bg-secondary-800"
              )}
              onClick={() => onRowClick?.(item)}
            >
              {columns.map((column) => (
                <td 
                  key={String(column.key)} 
                  className={cn(
                    "px-4 py-3 text-sm text-secondary-900 dark:text-secondary-100",
                    column.className
                  )}
                >
                  {column.render ? column.render(item) : String(item[column.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}