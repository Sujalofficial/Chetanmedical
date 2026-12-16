import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-[#BBD6C6] bg-secondary text-primary',
        outline: 'border-border bg-card text-foreground',
        warning: 'border-[#FCD34D] bg-[#FFFBEB] text-[#92400E]',
        muted: 'border-transparent bg-[#F3F4F6] text-[#4B5563]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { badgeVariants };
