import { Metadata } from 'next';
import { baseUrl } from '@/constants';
import Career from '@/components/career';
import { SectionHeading } from '@/components/section-heading';
import { careerContent } from '@/data';

export const metadata: Metadata = {
  title: 'Career | Lahiru Madushan Jayasundara',
  description:
    'Professional career timeline of Lahiru Madushan Jayasundara, covering software engineering roles, IoT work, and experience with AWS, AI, and real-time systems.',
  keywords: [
    'Lahiru career',
    'Madushan career',
    'Jayasundara career',
    'Lahiru Madushan career',
    'Lahiru Jayasundara career',
    'Lahiru Madushan Jayasundara career',
    'software engineer experience',
    'senior software engineer resume',
    'AWS AI engineer career',
  ],
  openGraph: {
    title: 'Career | Lahiru Madushan Jayasundara',
    description:
      'Review the professional experience and career history of software engineer Lahiru Madushan Jayasundara.',
    siteName: 'Lahiru Madushan',
    images: [`${baseUrl}/og-image.png`],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Career | Lahiru Madushan Jayasundara',
    description:
      'Career highlights and experience of software engineer Lahiru Madushan Jayasundara.',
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
    canonical: `${baseUrl}/career`,
  },
};

export default function CareerPage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-4xl px-6 pt-12 pb-24 sm:pt-20">
        <SectionHeading
          as="h1"
          index="02"
          eyebrow="Career"
          title={careerContent.heading}
          description={careerContent.description}
        />
        <Career />
      </div>
    </section>
  );
}
