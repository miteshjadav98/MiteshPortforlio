import { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = forwardRef(({ className, variant = 'primary', size = 'default', children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-white text-black hover:bg-teal-200 shadow-[0_0_28px_rgba(45,212,191,0.22)]",
    secondary: "glass text-white hover:bg-white/10",
    gradient: "bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-400 text-white hover:opacity-90 shadow-[0_0_24px_rgba(45,212,191,0.3)]"
  };

  const sizes = {
    default: "h-10 py-2 px-4 text-sm",
    lg: "h-12 py-3 px-8 text-base",
    icon: "h-10 w-10"
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
});
Button.displayName = "Button";
