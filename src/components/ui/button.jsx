import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-xs hover:bg-[#0B3D26] hover:-translate-y-0.5',
        gradient:
          'bg-gradient-to-r from-[#0F5132] to-[#0D9488] text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md',
        outline:
          'border border-primary/80 bg-card text-primary shadow-2xs hover:bg-secondary hover:-translate-y-0.5',
        secondary:
          'border border-border bg-secondary text-secondary-foreground hover:bg-accent',
        ghost: 'text-foreground hover:bg-secondary hover:text-primary',
        subtle:
          'border border-input bg-card text-foreground hover:bg-muted hover:-translate-y-0.5',
      },
      size: {
        default: 'min-h-[42px] px-4.5 py-2',
        sm: 'min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs',
        lg: 'min-h-[48px] px-6 py-3 text-sm',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
