import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Lottie from "lottie-react";
import errorAnimation from "@/assets/error-404.json";
import { Button } from "@/components/ui/button";
import { Home, RefreshCw } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Liquid Glass Background (if enabled) */}
      <div 
        data-us-project="L8XALYidHEvWpJ1aqlI5" 
        className="liquid-glass-bg"
        aria-hidden="true"
      />
      
      {/* Gradient Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/5" />
      
      {/* Content Container */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {/* Lottie Animation */}
        <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto mb-8">
          <Lottie 
            animationData={errorAnimation}
            loop={true}
            autoplay={true}
            className="w-full h-full"
          />
        </div>
        
        {/* Error Message */}
        <div className="space-y-4 animate-fade-in">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground">
            Page Not Found
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto">
            Oops! The page you're looking for seems to have wandered off into the digital void.
          </p>
          
          {/* Attempted Path */}
          <div className="mt-6 p-3 rounded-lg bg-muted/50 backdrop-blur-sm inline-block">
            <p className="text-sm text-muted-foreground">
              Attempted path: <code className="text-primary font-mono">{location.pathname}</code>
            </p>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-200">
          <Button 
            onClick={() => navigate("/")}
            size="lg"
            className="group"
          >
            <Home className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
            Back to Home
          </Button>
          <Button 
            onClick={() => window.location.reload()}
            variant="outline"
            size="lg"
            className="group"
          >
            <RefreshCw className="mr-2 h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
            Try Again
          </Button>
        </div>
        
        {/* Fun Message */}
        <div className="mt-12 text-sm text-muted-foreground animate-fade-in animation-delay-300">
          <p>🤖 Even our robot couldn't find this page!</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;