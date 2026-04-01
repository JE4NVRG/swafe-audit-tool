import { FolderOpen, Search, Plus } from "lucide-react";
import { Button } from "./Button";
import { Card } from "./Card";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ComponentType<any>;
  actionText?: string;
  action?: () => void;
  secondaryActionText?: string;
  secondaryAction?: () => void;
}

export function EmptyState({ 
  title, 
  description, 
  icon: Icon = FolderOpen, 
  actionText, 
  action, 
  secondaryActionText, 
  secondaryAction 
}: EmptyStateProps) {
  return (
    <Card className="text-center py-12">
      <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 dark:bg-primary-900/20">
        <Icon className="h-8 w-8 text-primary-600" />
      </div>
      <h3 className="mt-4 text-xl font-heading font-semibold text-secondary-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-2 text-secondary-600 dark:text-secondary-400 max-w-md mx-auto">
        {description}
      </p>
      <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
        {action && actionText && (
          <Button onClick={action}>
            <Plus className="mr-2 h-4 w-4" />
            {actionText}
          </Button>
        )}
        {secondaryAction && secondaryActionText && (
          <Button variant="outline" onClick={secondaryAction}>
            <Search className="mr-2 h-4 w-4" />
            {secondaryActionText}
          </Button>
        )}
      </div>
    </Card>
  );
}
