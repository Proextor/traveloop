import React, { useRef, useEffect, useCallback } from "react";

interface ClickSparkProps {
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  children: React.ReactNode;
  className?: string;
}

export const ClickSpark = ({
  sparkColor = "#00C2FF",
  sparkSize = 3,
  sparkRadius = 35,
  sparkCount = 6,
  duration = 600,
  children,
  className = "",
}: ClickSparkProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sparksRef = useRef<any[]>([]);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let activeSparks = false;

    sparksRef.current = sparksRef.current.filter((spark) => {
      const progress = (performance.now() - spark.startTime) / duration;
      if (progress >= 1) return false;

      activeSparks = true;
      const easeOut = 1 - Math.pow(1 - progress, 3); // Cubic ease out
      
      ctx.shadowBlur = 10;
      ctx.shadowColor = sparkColor;
      
      spark.particles.forEach((p: any) => {
        const currentRadius = p.targetRadius * easeOut;
        const x = spark.x + Math.cos(p.angle) * currentRadius;
        const y = spark.y + Math.sin(p.angle) * currentRadius;
        const currentSize = sparkSize * (1 - progress);
        
        ctx.beginPath();
        ctx.arc(x, y, currentSize, 0, Math.PI * 2);
        ctx.fillStyle = sparkColor;
        ctx.fill();
      });

      return true;
    });

    if (activeSparks) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [duration, sparkColor, sparkSize]);

  const handleClick = (e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;
    
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const particles = Array.from({ length: sparkCount }).map((_, i) => ({
      angle: (Math.PI * 2 * i) / sparkCount + (Math.random() * 0.2 - 0.1),
      targetRadius: sparkRadius * (0.7 + Math.random() * 0.3),
    }));

    // Prevent excessive stacking
    if (sparksRef.current.length > 5) {
      sparksRef.current.shift();
    }

    sparksRef.current.push({
      x,
      y,
      startTime: performance.now(),
      particles,
    });

    if (sparksRef.current.length === 1) {
      requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    let animationFrameId: number;
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
      }
    };

    // Initial delay to ensure DOM is ready
    const timeoutId = setTimeout(resizeCanvas, 100);
    
    const observer = new ResizeObserver(() => {
      animationFrameId = requestAnimationFrame(resizeCanvas);
    });
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`relative ${className}`} 
      onClick={handleClick}
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-[-50%] pointer-events-none z-50 w-[200%] h-[200%]"
        style={{ transform: 'translate(-25%, -25%)' }} // Expand canvas to avoid clipping
      />
      {children}
    </div>
  );
};
