import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full h-12 px-4 rounded-xl bg-neutral-100 text-neutral-900 placeholder:text-neutral-400 border border-neutral-200 transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 font-medium',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full px-4 py-3 rounded-xl bg-neutral-100 text-neutral-900 placeholder:text-neutral-400 border border-neutral-200 transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none font-medium',
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = 'Textarea';
