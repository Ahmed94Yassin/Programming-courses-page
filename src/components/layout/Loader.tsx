import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Brain, Sparkles } from 'lucide-react';

const Loader: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isHiding, setIsHiding] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const timer = setTimeout(() => {
      setIsHiding(true);
      setTimeout(() => setIsVisible(false), 600);
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[9999] flex items-center justify-center transition-all duration-700",
        isHiding && "opacity-0 scale-105 pointer-events-none"
      )}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/50 to-background" />
      <div className="absolute inset-0 bg-mesh opacity-40" />
      
      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-orb-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-orb-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/15 rounded-full blur-3xl animate-orb-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative text-center" style={{ perspective: '1000px' }}>
        {/* Main Icon Container */}
        <div className="relative mb-8">
          {/* Rotating Rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 border-2 border-primary/20 rounded-full animate-spin-slow" />
            <div className="absolute w-32 h-32 border-2 border-secondary/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '8s' }} />
            <div className="absolute w-24 h-24 border-2 border-accent/20 rounded-full animate-spin-slow" style={{ animationDuration: '6s' }} />
          </div>
          
          {/* Main Icon */}
          <div 
            className="relative w-32 h-32 mx-auto bg-gradient-to-br from-primary via-secondary to-accent rounded-3xl flex items-center justify-center shadow-neon animate-loader-3d"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Inner glow */}
            <div className="absolute inset-2 bg-gradient-to-br from-primary-light/30 to-transparent rounded-2xl" />
            <Brain className="w-14 h-14 text-primary-foreground relative z-10 animate-bounce-soft" />
            
            {/* Sparkles */}
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-tertiary animate-pulse" />
            <Sparkles className="absolute -bottom-2 -left-2 w-5 h-5 text-accent animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-extrabold mb-3 text-gradient-vibrant animate-pulse-glow">
          أكاديمية الذكاء
        </h2>
        
        <p className="text-muted-foreground mb-8 font-medium">جاري تحميل المستقبل...</p>

        {/* Progress Bar */}
        <div className="w-72 mx-auto">
          <div className="h-2 bg-muted/50 rounded-full overflow-hidden shadow-inner backdrop-blur">
            <div 
              className="h-full bg-gradient-to-l from-primary via-secondary to-accent rounded-full shadow-glow transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-3 font-medium">{progress}%</p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
