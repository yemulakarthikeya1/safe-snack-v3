import React from "react";
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: React.ElementType;
  intensity?: "light" | "medium" | "heavy";
}

export function GlassPanel({ 
  children, 
  className, 
  as: Component = "div", 
  intensity = "medium",
  ...props 
}: GlassPanelProps) {
  
  const intensityClasses = {
    light: "backdrop-blur-md bg-white/5",
    medium: "backdrop-blur-2xl bg-white/10",
    heavy: "backdrop-blur-3xl bg-white/20",
  };

  return (
    <Component 
      className={cn(
        "border border-white/10 rounded-3xl relative overflow-hidden transition-all duration-300",
        intensityClasses[intensity],
        "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]",
        className
      )} 
      {...props}
    >
      {/* Inner highlight for extra depth */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0))]" />
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </Component>
  );
}
