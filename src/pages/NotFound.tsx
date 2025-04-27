
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-slate-50 dark:from-background dark:to-slate-900/30 px-4">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 text-khmer-primary dark:text-khmer-secondary">404</h1>
        <div className="text-9xl mb-6">😵</div>
        <p className="text-xl md:text-2xl font-semibold mb-2">
          ទំព័រនេះមិនមានទេ
        </p>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          សូមអភ័យទោស ទំព័រដែលអ្នកកំពុងស្វែងរកមិនអាចរកឃើញទេ ឬត្រូវបានដកចេញ។
        </p>
        <Button asChild>
          <a href="/" className="flex items-center">
            <Home className="mr-2 h-4 w-4" /> ត្រឡប់ទៅទំព័រដើម
          </a>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
