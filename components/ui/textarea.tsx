import * as React from 'react';

import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'border-input bg-card placeholder:text-muted-foreground flex field-sizing-content min-h-32 w-full rounded-md border px-3 py-2.5 text-base transition-[color,border-color,box-shadow] outline-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 md:text-[15px]',
        'hover:border-foreground/40 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring',
        'aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive',
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
