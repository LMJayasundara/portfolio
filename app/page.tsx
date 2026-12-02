import { avatar, baseUrl } from '@/constants';
import { heroContent } from '@/data';
import { SocialLinks } from '@/components/social-links';
import { DotGrid } from '@/components/dot-grid';
import { ProductList } from '@/components/product-list';
import { StatusPill } from '@/components/status-pill';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Lahiru Madushan Jayasundara | Senior Software Engineer',
  description:
    'Learn more about software engineer Lahiru Madushan Jayasundara, his background, and focus on full‑stack development, AWS serverless architecture, and AI agent integration.',
  keywords: [
    'about Lahiru',
    'about Madushan',
    'about Jayasundara',
    'about Lahiru Madushan',
    'about Lahiru Jayasundara',
    'about Lahiru Madushan Jayasundara',
    'software engineer bio',
    'full-stack engineer',
    'AI engineer',
    'AWS serverless developer',
    'Clavda',
    'OpenPrompt',
    'AI Pub',
  ],
  openGraph: {
    title: 'Lahiru Madushan Jayasundara',
    description:
      'Bio and background of software engineer Lahiru Madushan Jayasundara, including focus areas in AI, serverless, and full‑stack development.',
    siteName: 'Lahiru Madushan',
    images: [`${baseUrl}/og-image.png`],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lahiru Madushan Jayasundara',
    description:
      'Get to know software engineer Lahiru Madushan Jayasundara and his expertise in AI and serverless full‑stack development.',
    creator: '@lahirujayasundara',
    images: [`${baseUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: `${baseUrl}`,
  },
};

// Hero entrance: each block rises in, one after another.
const rise =
  'animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-700 ease-out motion-reduce:animate-none';

export default function Home() {
  // The last word of the name is set in italic.
  const nameParts = avatar.name.split(' ');
  const lastName = nameParts.length > 1 ? nameParts.pop() : undefined;
  const firstNames = nameParts.join(' ');
  const { role } = heroContent;

  return (
    <section className="relative isolate flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            url: baseUrl,
            mainEntity: { '@id': `${baseUrl}/#person` },
          }),
        }}
      />
      <DotGrid />

      <div className="mx-auto w-full max-w-4xl px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
        {/* Headshot and status */}
        <div className={`mb-8 flex flex-wrap items-center gap-4 ${rise}`}>
          <div className="relative size-[72px] shrink-0 overflow-hidden rounded-full ring-1 ring-border ring-offset-[3px] ring-offset-background">
            <Image
              src="/headshot.png"
              alt={avatar.name}
              fill
              priority
              sizes="72px"
              className="object-cover object-[50%_30%] transition-[filter] duration-500 hover:grayscale"
            />
          </div>
          <StatusPill>{heroContent.status}</StatusPill>
        </div>

        {/* Name and role */}
        <h1
          className={`${rise} delay-75 font-serif text-[44px] leading-[46px] font-normal tracking-[-0.025em] sm:text-[64px] sm:leading-[64px]`}
        >
          {firstNames} {lastName && <em>{lastName}</em>}
        </h1>
        <p
          className={`${rise} delay-150 mt-5 max-w-[36ch] text-[17px] leading-[26px] tracking-[-0.01em] text-muted-foreground sm:text-xl sm:leading-[30px]`}
        >
          {role.lead} <strong className="font-medium text-foreground">{role.focus}</strong> on{' '}
          <mark className="highlight">{role.highlight}</mark>.
        </p>
        <p
          className={`${rise} delay-200 mt-3 flex items-center gap-1.5 font-mono text-[13px] leading-5 text-muted-foreground`}
        >
          <MapPin className="size-3.5" aria-hidden="true" />
          {heroContent.location}
        </p>

        <p
          className={`${rise} delay-200 mt-6 max-w-[62ch] text-base leading-[26px] text-muted-foreground`}
        >
          {heroContent.bio}
        </p>

        {/* Actions */}
        <div className={`${rise} delay-300 mt-8 flex flex-wrap items-center gap-3`}>
          <Button variant="volt" size="lg" asChild>
            <Link href="/contact">
              Get in touch
              <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/projects">View projects</Link>
          </Button>
          <SocialLinks compact />
        </div>

        {/* Live products */}
        <div className={`${rise} delay-500`}>
          <ProductList />
        </div>
      </div>
    </section>
  );
}
