import Link from "next/link";
import { Shield, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/Button";
import { Card, CardContent } from "@/components/Card";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-950 dark:to-secondary-900 flex items-center justify-center px-4">
      <Card className="max-w-md w-full">
        <CardContent className="text-center py-8">
          <div className="h-24 w-24 bg-secondary-100 dark:bg-secondary-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="h-12 w-12 text-secondary-400 dark:text-secondary-500" />
          </div>
          <h1 className="text-4xl font-heading font-bold text-secondary-900 dark:text-white mb-2">
            404
          </h1>
          <h2 className="text-xl font-heading font-semibold text-secondary-700 dark:text-secondary-300 mb-4">
            Page Not Found
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button>
                <Home className="h-4 w-4 mr-2" />
                Go Home
              </Button>
            </Link>
            <Button variant="outline" onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
