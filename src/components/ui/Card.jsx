import { forwardRef } from 'react';
import { cn } from './Button';

export const Card = forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("glass-card overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30", className)}
    {...props}
  >
    {children}
  </div>
));
Card.displayName = "Card";

export const Badge = ({ children, className }) => (
  <span className={cn("px-2.5 py-1 rounded-full font-mono text-[11px] bg-teal-400/[0.08] text-teal-200 border border-teal-300/20", className)}>
    {children}
  </span>
);
