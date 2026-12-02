import { avatar, baseUrl, links } from '@/constants';
import { experiences, heroContent, packages, products } from '@/data';

export const dynamic = 'force-static';

// llms.txt (llmstxt.org): a plain summary AI assistants and AI search can read in one fetch.
export function GET() {
  const aka = (names?: string[]) => (names?.length ? ` (also: ${names.join(', ')})` : '');
  const body = [
    `# ${avatar.name}`,
    '',
    `> ${heroContent.bio} Based in ${heroContent.location}.`,
    '',
    'Also known as: Lahiru, Lahiru Madushan, Lahiru Jayasundara, Madushan Jayasundara, L. M. Jayasundara, madushanx.',
    '',
    '## Pages',
    `- [About](${baseUrl}/): who he is and what he builds`,
    `- [Career](${baseUrl}/career): work history`,
    `- [Projects](${baseUrl}/projects): products, client work and npm packages`,
    `- [Contact](${baseUrl}/contact): contact form`,
    '',
    '## Profiles',
    ...links.map(link => `- [${link.title}](${link.url})`),
    '',
    '## Work',
    ...experiences.map(
      job =>
        `- ${job.company}: ${job.roles.map(role => `${role.title} (${role.period})`).join(', ')}`
    ),
    '',
    '## Products he built',
    ...products.map(p => `- [${p.title}](${p.demo})${aka(p.aka)}: ${p.description}`),
    '',
    '## Open-source packages (npm)',
    ...packages.map(
      p => `- [${p.title}](https://www.npmjs.com/package/${p.npm}): ${p.description}`
    ),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
