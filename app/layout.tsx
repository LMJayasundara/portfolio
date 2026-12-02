import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { GoogleAnalytics } from '@next/third-parties/google';

import type { Metadata, Viewport } from 'next';
import { avatar, baseUrl, links } from '@/constants';
import { heroContent, products } from '@/data';
import { geistMono, geistSans, instrumentSerif } from './fonts';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fffcf4' },
    { media: '(prefers-color-scheme: dark)', color: '#1e1b1b' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Lahiru Madushan Jayasundara | Senior Software Engineer',
  applicationName: 'Lahiru Madushan',
  manifest: '/manifest.webmanifest',
  description:
    'Lahiru Madushan Jayasundara is a Senior Software Engineer at Vega Innovations in Colombo, Sri Lanka, who built Clavda, OpenPrompt and AI Pub.',
  keywords: [
    'Lahiru',
    'Madushan',
    'Jayasundara',
    'Lahiru Madushan',
    'Lahiru Jayasundara',
    'Lahiru Madushan Jayasundara',
    'madushanx',
    'Vega Innovations',
    'Clavda',
    'OpenPrompt',
    'AI Pub',
    'software engineer Sri Lanka',
    'full-stack developer',
    'Next.js',
    'React',
    'TypeScript',
    'AWS',
    'serverless',
    'AI',
    'Amazon Bedrock',
    'portfolio',
  ],
  openGraph: {
    title: 'Lahiru Madushan Jayasundara',
    description:
      'Explore the work, experience, and projects of Lahiru Madushan Jayasundara, a software engineer focused on full‑stack development, AWS serverless, and AI solutions.',
    siteName: 'Lahiru Madushan',
    images: [`${baseUrl}/og-image.png`],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lahiru Madushan Jayasundara',
    description:
      'Software engineer specializing in full‑stack development, AWS serverless architecture, and AI-powered applications.',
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // One graph that tells Google and AI search who this is, every profile that is
  // the same person, where he works, and the product sites he built.
  const person = { '@id': `${baseUrl}/#person` };
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: 'Lahiru Madushan',
        alternateName: ['Lahiru Madushan Jayasundara', 'Lahiru Jayasundara', 'lahirumadushan.com'],
        url: baseUrl,
        publisher: person,
        about: person,
      },
      {
        '@type': 'Person',
        ...person,
        name: avatar.name,
        givenName: 'Lahiru',
        additionalName: 'Madushan',
        familyName: 'Jayasundara',
        alternateName: [
          'Lahiru',
          'Madushan',
          'Lahiru Madushan',
          'Lahiru Jayasundara',
          'Madushan Jayasundara',
          'L. M. Jayasundara',
          'LM Jayasundara',
          'J. M. Lahiru Jayasundara',
          'madushanx',
          'LMJayasundara',
        ],
        url: baseUrl,
        image: `${baseUrl}/headshot.png`,
        description: heroContent.bio,
        jobTitle: 'Senior Software Engineer',
        worksFor: {
          '@type': 'Organization',
          name: 'Vega Innovations',
          alternateName: ['Vega Innovation', 'Vega Innovations Sri Lanka'],
        },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Uva Wellassa University' },
        address: { '@type': 'PostalAddress', addressLocality: 'Colombo', addressCountry: 'LK' },
        knowsAbout: [
          'Full-stack development',
          'AWS serverless',
          'AI agents',
          'Amazon Bedrock',
          'Next.js',
          'NestJS',
          'TypeScript',
          'IoT',
          'OCPP',
          'WebRTC',
        ],
        sameAs: [
          ...links.filter(link => link.url.startsWith('http')).map(link => link.url),
          'https://www.npmjs.com/~jayasundara',
        ],
      },
      ...products.map(product => ({
        '@type': 'SoftwareApplication',
        name: product.title,
        alternateName: product.aka,
        url: product.demo,
        description: product.description,
        creator: person,
      })),
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="top-right" />
          <div className="relative flex min-h-screen flex-col overflow-x-hidden">
            <Navbar />
            <main className="flex flex-1 flex-col pt-16 overflow-x-hidden">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId="G-0Y0JC8NRTC" />
    </html>
  );
}
