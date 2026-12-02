import { links } from '@/constants';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type SocialLinksProps = {
  /** Icon-only buttons (the hero). Otherwise labels show from the sm breakpoint up. */
  compact?: boolean;
  className?: string;
};

export function SocialLinks({ compact = false, className }: SocialLinksProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {links.map(link => {
        const external = /^https?:/.test(link.url);
        return (
          <Button key={link.title} variant="outline" size={compact ? 'icon-lg' : 'default'} asChild>
            <a
              href={link.url}
              aria-label={link.title}
              title={link.title}
              {...(external ? { target: '_blank', rel: 'me noopener noreferrer' } : {})}
            >
              <link.icon />
              {!compact && <span className="hidden sm:inline">{link.title}</span>}
            </a>
          </Button>
        );
      })}
    </div>
  );
}
