import { ArrowUpRight, Github, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Project } from '@/data';
import { cn } from '@/lib/utils';

const MAX_TECH = 6;

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

const npmUrl = (name: string) => `https://www.npmjs.com/package/${name}`;

/** Where a click on the card goes: the live site, else the repo, else npm. */
function primaryHref(project: Project) {
  return project.demo ?? project.github ?? (project.npm ? npmUrl(project.npm) : undefined);
}

type ProjectCardProps = {
  project: Project;
  /** Shown top-left when the project has no label of its own, e.g. "W—01". */
  index?: string;
  /** Label for the demo link. Default "Preview". */
  demoLabel?: string;
};

export function ProjectCard({ project, index, demoLabel = 'Preview' }: ProjectCardProps) {
  const shown = project.tech.slice(0, MAX_TECH);
  const hidden = project.tech.slice(MAX_TECH);
  const href = primaryHref(project);
  const hasActions = Boolean(
    project.demo || project.github || project.npm || project.links?.length
  );

  return (
    <Card
      className={cn(
        'group relative gap-0 p-6',
        href &&
          'transition-[border-color,box-shadow,transform] duration-250 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-0.5 hover:border-input hover:shadow-float motion-reduce:transition-none motion-reduce:hover:translate-y-0'
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="truncate font-mono text-xs font-medium tracking-[0.08em] text-volt-text">
          {project.label ?? index}
        </span>
        {href && (
          <ArrowUpRight
            aria-hidden="true"
            className="size-[18px] shrink-0 text-muted-foreground transition-[transform,color] duration-250 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-foreground motion-reduce:transition-none"
          />
        )}
      </div>

      <h3 className="text-lg leading-[26px] font-semibold tracking-[-0.01em] text-pretty">
        {href ? (
          // The whole card opens the project; the buttons below sit above this link.
          <a
            href={href}
            {...external}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-2 line-clamp-5 text-sm leading-[22px] text-muted-foreground">
        {project.description}
      </p>

      {project.npm && (
        <code className="relative z-10 mt-4 flex items-center gap-2 overflow-x-auto rounded-md border bg-muted px-3 py-2 font-mono text-[13px] leading-5 whitespace-nowrap text-foreground select-all">
          <span className="text-muted-foreground select-none" aria-hidden="true">
            $
          </span>
          npm i {project.npm}
        </code>
      )}

      <div className="mt-5 flex flex-wrap gap-1.5">
        {shown.map(tech => (
          <Badge key={tech} variant="tech">
            {tech}
          </Badge>
        ))}
        {hidden.length > 0 && (
          <Badge variant="tech" title={hidden.join(', ')}>
            +{hidden.length}
          </Badge>
        )}
      </div>

      {hasActions && (
        <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-6">
          {project.demo && (
            <Button variant="secondary" size="sm" asChild>
              <a href={project.demo} {...external}>
                {demoLabel}
                <ArrowUpRight />
              </a>
            </Button>
          )}
          {project.npm && (
            <Button variant="secondary" size="sm" asChild>
              <a href={npmUrl(project.npm)} {...external}>
                <Package />
                npm
              </a>
            </Button>
          )}
          {project.github && (
            <Button variant="ghost" size="sm" asChild>
              <a href={project.github} {...external}>
                <Github />
                GitHub
              </a>
            </Button>
          )}
          {project.links?.map(link => (
            <Button key={link.href} variant="ghost" size="sm" asChild>
              <a href={link.href} {...external}>
                {link.label}
                <ArrowUpRight />
              </a>
            </Button>
          ))}
        </div>
      )}
    </Card>
  );
}

type ProjectGroupProps = {
  /** Mono prefix for cards without a label: "W" gives W—01, W—02… */
  prefix?: string;
  title: string;
  description?: string;
  items: Project[];
  demoLabel?: string;
};

export function ProjectGroup({ prefix, title, description, items, demoLabel }: ProjectGroupProps) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b pb-4">
        <h2 className="font-serif text-[32px] leading-9 font-normal tracking-[-0.015em]">
          {title}
        </h2>
        <span className="font-mono text-xs tracking-[0.08em] text-muted-foreground">
          {String(items.length).padStart(2, '0')} {items.length === 1 ? 'ITEM' : 'ITEMS'}
        </span>
      </div>
      {description && (
        <p className="mb-6 max-w-[62ch] text-sm leading-[22px] text-muted-foreground">
          {description}
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={prefix ? `${prefix}—${String(i + 1).padStart(2, '0')}` : undefined}
            demoLabel={demoLabel}
          />
        ))}
      </div>
    </section>
  );
}
