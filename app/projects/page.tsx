import { Metadata } from 'next';
import { baseUrl } from '@/constants';
import { ProjectGroup } from '@/components/projects';
import { SectionHeading } from '@/components/section-heading';
import { packages, products, projects, projectsContent } from '@/data';

export const metadata: Metadata = {
  title: 'Projects: Clavda, OpenPrompt, AI Pub | Lahiru Madushan',
  description:
    'Products, client work and open-source packages by Lahiru Madushan Jayasundara, including Clavda, Clavda Bot, OpenPrompt, AI Pub, AI agents, AWS serverless platforms and npm packages.',
  keywords: [
    'Lahiru projects',
    'Madushan projects',
    'Jayasundara projects',
    'Lahiru Madushan projects',
    'Lahiru Jayasundara projects',
    'Lahiru Madushan Jayasundara projects',
    'software projects',
    'AI projects',
    'AWS serverless projects',
    'Next.js portfolio projects',
    'Clavda',
    'Clavda Bot',
    'OpenPrompt',
    'AI Pub',
    'npm packages',
  ],
  openGraph: {
    title: 'Projects: Clavda, OpenPrompt, AI Pub | Lahiru Madushan',
    description:
      'Explore highlighted projects by Lahiru Madushan Jayasundara across AI, serverless architectures, and full‑stack web development.',
    siteName: 'Lahiru Madushan',
    images: [`${baseUrl}/og-image.png`],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects: Clavda, OpenPrompt, AI Pub | Lahiru Madushan',
    description:
      'Highlighted AI, serverless, and full‑stack software projects by Lahiru Madushan Jayasundara.',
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
    canonical: `${baseUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-4xl px-6 pt-12 pb-24 sm:pt-20">
        <SectionHeading
          as="h1"
          index="03"
          eyebrow="Projects"
          title={projectsContent.heading}
          description={projectsContent.description}
        />
        <div className="space-y-16">
          <ProjectGroup
            title="Products"
            description="Live products I have designed, built and shipped."
            items={products}
            demoLabel="Visit site"
          />
          <ProjectGroup
            title="Open source"
            description="Packages published on npm."
            items={packages}
          />
          <ProjectGroup
            prefix="W"
            title="Client & platform work"
            description="Platforms built for clients and employers. The code is private, so these have no public links."
            items={projects}
          />
        </div>
      </div>
    </section>
  );
}
