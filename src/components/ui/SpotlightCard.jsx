import { useRef, useCallback } from 'react';
import { cn } from './Button';

/* Card with a mouse-tracking radial glow (see .spotlight in index.css) */
export function SpotlightCard({ className, children, as: Tag = 'div', ...props }) {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Tag
      ref={ref}
      onMouseMove={onMouseMove}
      className={cn(
        'spotlight glass-card transition-colors duration-300 hover:border-teal-300/20',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
