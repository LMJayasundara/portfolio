import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  /** Two digits, following the page order: About 01, Career 02, Projects 03, Contact 04. */
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-10 grid gap-3', className)}>
      {(index || eyebrow) && (
        <p className="eyebrow">
          {index && <span className="text-volt-text">{index}</span>}
          {index && eyebrow && ' / '}
          {eyebrow}
        </p>
      )}
      <Heading className="font-serif text-[36px] leading-10 font-normal tracking-[-0.02em] text-foreground sm:text-[48px] sm:leading-[52px]">
        {title}
      </Heading>
      {description && (
        <p className="max-w-[62ch] text-base leading-[26px] text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
