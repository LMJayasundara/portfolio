import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent text-sm font-medium tracking-[-0.005em] transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0",
    'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
    'aria-invalid:border-destructive',
    // Trailing arrows nudge toward where they point.
    '[&_.lucide-arrow-right]:transition-transform [&_.lucide-arrow-up-right]:transition-transform',
    'hover:[&_.lucide-arrow-right]:translate-x-[3px] hover:[&_.lucide-arrow-up-right]:translate-x-0.5 hover:[&_.lucide-arrow-up-right]:-translate-y-0.5',
    'motion-reduce:transition-none motion-reduce:active:translate-y-0',
  ],
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/88',
        volt: 'bg-volt text-volt-foreground shadow-glow hover:-translate-y-px hover:brightness-105 motion-reduce:hover:translate-y-0',
        destructive: 'bg-destructive text-background hover:bg-destructive/90',
        outline:
          'border-border bg-background shadow-xs hover:border-input hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'h-auto rounded-none px-0 text-volt-text underline decoration-1 underline-offset-4 hover:decoration-2 has-[>svg]:px-0',
      },
      size: {
        default: 'h-9 px-4 has-[>svg]:px-3.5',
        xs: "h-6 gap-1 px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 gap-1.5 px-3 text-[13px] has-[>svg]:px-2.5',
        lg: "h-11 px-[22px] text-[15px] has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-[18px]",
        icon: 'size-9',
        'icon-xs': "size-6 [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8',
        'icon-lg': "size-11 [&_svg:not([class*='size-'])]:size-[18px]",
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
