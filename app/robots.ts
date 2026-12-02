import { MetadataRoute } from 'next';
import { baseUrl } from '@/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    // One rule for every crawler, AI search bots (GPTBot, ClaudeBot, PerplexityBot,
    // Google-Extended) included. /_next must stay crawlable or Google can't render pages.
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
