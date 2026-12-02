'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ModeToggle({ className }: { className?: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const currentTheme = resolvedTheme ?? theme;
  const isDark = currentTheme === 'dark';

  const handleToggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      onClick={handleToggle}
      className={cn('relative text-muted-foreground hover:text-foreground', className)}
    >
      <Sun className="absolute size-[18px] stroke-[1.75] scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90 motion-reduce:transition-none" />
      <Moon className="absolute size-[18px] stroke-[1.75] scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0 motion-reduce:transition-none" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
