'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { navItems } from '@/constants';
import { cn } from '@/lib/utils';

export const NavigationSheet = ({ name }: { name: string }) => {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="icon" variant="outline" aria-label="Open menu">
          <Menu className="size-[18px]" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 bg-card p-0 sm:max-w-sm">
        <SheetHeader className="px-6 pt-5 pb-3">
          <SheetTitle className="font-serif text-2xl leading-7 font-normal tracking-[-0.01em]">
            {name}
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Main" className="grid border-t px-6 pt-1 pb-6">
          {navItems.map((item, i) => {
            const isActive = pathname === item.url;
            return (
              <SheetClose asChild key={item.url}>
                <Link
                  href={item.url}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-baseline gap-3 border-b py-3 font-serif text-[32px] leading-9 tracking-[-0.015em] text-foreground outline-none last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                    isActive && 'italic'
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-xs not-italic tracking-[0.08em]',
                      isActive ? 'text-volt-text' : 'text-muted-foreground'
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.title}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};
