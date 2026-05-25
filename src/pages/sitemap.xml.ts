import type { APIRoute } from 'astro';

const SITE = 'https://kalkul.al';
const now = new Date().toISOString().split('T')[0];

const pages = [
  // Albanian (primary)
  { url: '/', priority: '1.0', freq: 'weekly' },
  { url: '/paga', priority: '0.9', freq: 'monthly' },
  { url: '/hipoteka', priority: '0.9', freq: 'monthly' },
  { url: '/bankat', priority: '0.8', freq: 'weekly' },
  { url: '/krahasim', priority: '0.8', freq: 'monthly' },
  { url: '/blog', priority: '0.7', freq: 'weekly' },
  { url: '/about', priority: '0.5', freq: 'monthly' },
  // Albanian blog posts
  { url: '/blog/profesionet-me-te-paguara-shqiperi-2025', priority: '0.6', freq: 'monthly' },
  { url: '/blog/si-te-llogarisesh-pagen-neto', priority: '0.6', freq: 'monthly' },
  { url: '/blog/cfare-banke-te-zgjedhesh-hipoteke-2025', priority: '0.6', freq: 'monthly' },
  { url: '/blog/sa-duhet-te-fitosh-per-shtepie-tirane', priority: '0.6', freq: 'monthly' },
  { url: '/blog/it-apo-mjekesi-cfare-paguan-me-shume', priority: '0.6', freq: 'monthly' },
  { url: '/blog/puna-remote-shqiperi-tendencat-2025', priority: '0.6', freq: 'monthly' },
  // English
  { url: '/en/', priority: '0.9', freq: 'weekly' },
  { url: '/en/paga', priority: '0.8', freq: 'monthly' },
  { url: '/en/hipoteka', priority: '0.8', freq: 'monthly' },
  { url: '/en/bankat', priority: '0.7', freq: 'weekly' },
  { url: '/en/krahasim', priority: '0.7', freq: 'monthly' },
  { url: '/en/blog', priority: '0.6', freq: 'weekly' },
  { url: '/en/about', priority: '0.4', freq: 'monthly' },
  // English blog posts
  { url: '/en/blog/top-paying-jobs-albania-2025', priority: '0.6', freq: 'monthly' },
  { url: '/en/blog/how-to-calculate-net-salary-albania', priority: '0.6', freq: 'monthly' },
  { url: '/en/blog/best-bank-mortgage-albania-2025', priority: '0.6', freq: 'monthly' },
  { url: '/en/blog/how-much-to-buy-apartment-tirana', priority: '0.6', freq: 'monthly' },
  { url: '/en/blog/it-vs-medicine-salary-albania', priority: '0.6', freq: 'monthly' },
  { url: '/en/blog/remote-work-albania-2025', priority: '0.6', freq: 'monthly' },
  // Spanish
  { url: '/es/', priority: '0.5', freq: 'monthly' },
];

export const GET: APIRoute = () => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(p => `  <url>
    <loc>${SITE}${p.url}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
