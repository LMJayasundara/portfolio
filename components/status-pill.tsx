import { cn } from '@/lib/utils';

type StatusPillProps = {
  children: React.ReactNode;
  /** Pulse the volt light. Use false for static facts such as a time zone. */
  pulse?: boolean;
  className?: string;
};

export function StatusPill({ children, pulse = true, className }: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex h-[30px] items-center gap-2.5 rounded-full border bg-card pr-3.5 pl-3 font-mono text-[13px] tracking-[-0.01em] text-foreground',
        className
      )}
    >
      <span className="relative flex size-2" aria-hidden="true">
        {pulse && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-volt opacity-75 [animation-duration:2s] motion-reduce:hidden" />
        )}
        <span className="relative inline-flex size-2 rounded-full bg-volt shadow-[inset_0_0_0_1px_var(--volt-text)]" />
      </span>
      {children}
    </span>
  );
}
