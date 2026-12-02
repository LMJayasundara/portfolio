import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="fixed inset-0 z-10 overflow-hidden">
      <video autoPlay loop muted className="absolute inset-0 h-full w-full object-cover">
        <source src="/page-not-found.webm" type="video/webm" />
      </video>
      <div className="not-found absolute inset-0 h-full w-full bg-background/90" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-14 text-center">
        <p className="eyebrow">
          <span className="text-volt-text">404</span> / Not found
        </p>
        <h1 className="mt-3 font-serif text-[44px] leading-[46px] font-normal tracking-[-0.025em] text-balance text-foreground sm:text-[64px] sm:leading-[64px]">
          Page <em>not found</em>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-[26px] text-muted-foreground">
          The page you are looking for does not exist.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button variant="volt" size="lg" asChild>
            <Link href="/">Go back home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
