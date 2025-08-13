import {type ComponentProps, forwardRef } from 'react';

type ButtonProps = ComponentProps<'button'> & { variant?: 'primary' | 'secondary' | 'ghost' };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ className = '', variant = 'primary', ...props }, ref) {
  const cls = ['btn', variant === 'primary' ? 'primary' : variant === 'ghost' ? 'ghost' : ''].filter(Boolean).join(' ');
  return <button ref={ref} className={`${cls} ${className}`} {...props} />;
});
