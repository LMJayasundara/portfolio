import { Metadata } from 'next';
import { contactContent } from '@/data';
import { baseUrl } from '@/constants';
import ContactForm from '@/components/contact';
import { SectionHeading } from '@/components/section-heading';

export const metadata: Metadata = {
  title: 'Contact | Lahiru Madushan Jayasundara',
  description:
    'Contact Lahiru Madushan Jayasundara for software engineering opportunities, collaborations, or questions about AI, serverless, and full‑stack projects.',
  keywords: [
    'contact Lahiru',
    'contact Madushan',
    'contact Jayasundara',
    'contact Lahiru Madushan',
    'contact Lahiru Jayasundara',
    'contact Lahiru Madushan Jayasundara',
    'hire software engineer',
    'contact senior software engineer',
    'AI engineer contact',
  ],
  openGraph: {
    title: 'Contact | Lahiru Madushan Jayasundara',
    description:
      'Reach out to Lahiru Madushan Jayasundara for collaboration, consulting, or new software engineering opportunities.',
    siteName: 'Lahiru Madushan',
    images: [`${baseUrl}/og-image.png`],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Lahiru Madushan Jayasundara',
    description:
      'Get in touch with software engineer Lahiru Madushan Jayasundara for new opportunities and collaborations.',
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
    canonical: `${baseUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-4xl px-6 pt-12 pb-24 sm:pt-20">
        <SectionHeading
          as="h1"
          index="04"
          eyebrow="Contact"
          title={contactContent.heading}
          description={contactContent.description}
        />
        <div className="max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
