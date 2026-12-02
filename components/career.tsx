import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { experiences } from '@/data';
import { cn } from '@/lib/utils';

export default function Career() {
  return (
    <ol className="relative list-none">
      {/* Timeline rail */}
      <span
        aria-hidden="true"
        className="absolute top-3 bottom-0 left-[5px] w-px bg-linear-to-b from-border from-80% to-transparent"
      />

      {experiences.map(
        ({ company, location, image, roles, technologies, workMode, link, current }, index) => (
          <li className="relative pb-12 pl-8 last:pb-0" key={`${company}-${index}`}>
            {/* Timeline dot: filled volt for the present job */}
            <span
              aria-hidden="true"
              className={cn(
                'absolute top-2 left-0 size-[11px] rounded-full border-[1.5px]',
                current
                  ? 'border-volt-text bg-volt ring-4 ring-volt-muted'
                  : 'border-input bg-background'
              )}
            />

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h2 className="text-xl leading-7 font-semibold tracking-[-0.01em]">{company}</h2>
              {workMode && <Badge variant="outline">{workMode}</Badge>}
            </div>
            {location && (
              <p className="mt-0.5 font-mono text-[13px] leading-5 text-muted-foreground">
                {location}
              </p>
            )}

            {roles.map(role => (
              <div className="mt-6" key={role.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-base leading-6 font-semibold">{role.title}</h3>
                  <span className="font-mono text-[13px] leading-5 text-muted-foreground">
                    {role.period}
                  </span>
                </div>
                <ul className="mt-3 grid list-none gap-2">
                  {role.highlights.map(item => (
                    <li
                      className="relative pl-5 text-[15px] leading-6 text-muted-foreground before:absolute before:top-3 before:left-0.5 before:h-px before:w-2 before:bg-input"
                      key={item}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {technologies.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {technologies.map(tech => (
                  <Badge key={tech} variant="tech">
                    {tech}
                  </Badge>
                ))}
              </div>
            )}

            {image && (
              <div className="relative mt-5 h-40 w-full overflow-hidden rounded-xl border bg-card">
                <Image
                  src={image}
                  alt={roles[0]?.title ?? company}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 848px, 100vw"
                />
              </div>
            )}

            {link && (
              <Button variant="ghost" size="sm" className="mt-3 -ml-3" asChild>
                <a href={link} target="_blank" rel="noopener noreferrer">
                  View more
                  <ArrowUpRight />
                </a>
              </Button>
            )}
          </li>
        )
      )}
    </ol>
  );
}
