import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Lahiru Portfolio',
    short_name: 'Lahiru Portfolio',
    description:
      'Portfolio of Lahiru Jayasundara, software engineer specializing in full-stack development, AWS serverless architecture, and AI agent integration.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fffcf4',
    theme_color: '#1e1b1b',
    lang: 'en',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
