interface SunburstProps {
  className?: string;
  opacity?: number;
}

export function Sunburst({ className = '', opacity = 0.12 }: SunburstProps) {
  return (
    <div 
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vmax] h-[150vmax] animate-rotate-slow sunburst"
        style={{ animationDuration: '60s' }}
      />
    </div>
  );
}
