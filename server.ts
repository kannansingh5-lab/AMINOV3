import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
}

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'Essential Amino Acids vs. Whey Protein After 40 Guide',
    description:
      'Compare free-form Essential Amino Acids vs. whey protein after 40 for absorption, digestion, and bloating in our 2026 Advanced Amino Formula™ guide.',
    h1: 'Essential Amino Acids vs. Whey Protein After 40: Which Supports Muscle Better?',
  },
  '/essential-amino-acids-vs-whey-protein.html': {
    path: '/essential-amino-acids-vs-whey-protein.html',
    title: 'Essential Amino Acids vs. Whey Protein After 40 Guide',
    description:
      'Compare free-form Essential Amino Acids vs. whey protein after 40 for absorption, digestion, and bloating in our 2026 Advanced Amino Formula™ guide.',
    h1: 'Essential Amino Acids vs. Whey Protein After 40: Which Supports Muscle Better?',
  },
  '/review': {
    path: '/review',
    title: 'Advanced Amino Formula™ 2026 Review & Bundle Pricing',
    description:
      'Read our 2026 Advanced Amino Formula™ clinical review covering 99% Net Nitrogen Utilization, all 8 essential amino acids, and bundle savings up to $70.20.',
    h1: 'Advanced Amino Formula™ 2026 Clinical & Value Review',
  },
  '/dosage-calculator': {
    path: '/dosage-calculator',
    title: 'Daily Protein & EAA Dosage Estimator After 40',
    description:
      'Estimate your daily protein target, free-form EAA tablet serving, and calorie savings compared to whey protein shakes based on age and weight.',
    h1: 'Daily Protein & Free-Form EAA Dosage Estimator',
  },
};

function getRequestOrigin(req: express.Request): string {
  const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000')
    .toString()
    .split(',')[0]
    .trim();
  const protoHeader = (req.headers['x-forwarded-proto'] || req.protocol || 'https')
    .toString()
    .split(',')[0]
    .trim();
  return `${protoHeader}://${rawHost}`;
}

async function createServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json());

  // Enforce canonical non-www host via HTTP 301 redirect in production
  app.use((req, res, next) => {
    const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '')
      .toString()
      .split(',')[0]
      .trim();
    if (rawHost.toLowerCase().startsWith('www.')) {
      const canonicalHost = rawHost.slice(4);
      const protoHeader = (req.headers['x-forwarded-proto'] || req.protocol || 'https')
        .toString()
        .split(',')[0]
        .trim();
      return res.redirect(301, `${protoHeader}://${canonicalHost}${req.originalUrl}`);
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'vitalpulse-amino-guide' });
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = getRequestOrigin(req);
    const paths = [
      ...Object.values(ROUTE_SEO).map((r) => ({
        path: r.path,
        priority: r.path === '/' ? '1.0' : '0.8',
      })),
      { path: '/blog.html', priority: '0.8' },
      { path: '/bcaas-vs-essential-amino-acids.html', priority: '0.8' },
      { path: '/maintain-muscle-after-50.html', priority: '0.8' },
      { path: '/net-nitrogen-utilization-guide.html', priority: '0.8' },
    ];
    const urls = paths
      .map(
        (route) =>
          `  <url>\n    <loc>${origin}${route.path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
      )
      .join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    );
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) {
        res.status(404).send('Build output not found. Run npm run build.');
        return;
      }

      const routeMeta = ROUTE_SEO[req.path] || ROUTE_SEO['/'];
      const origin = getRequestOrigin(req);
      const canonicalUrl = `${origin}${routeMeta.path}`;

      let html = fs.readFileSync(indexPath, 'utf-8');
      html = html
        .replace(/<title>.*?<\/title>/, `<title>${routeMeta.title}</title>`)
        .replace(
          /<meta name="description" content="[^"]*"\s*\/>/,
          `<meta name="description" content="${routeMeta.description}" />`
        )
        .replace(
          /<meta property="og:title" content="[^"]*"\s*\/>/,
          `<meta property="og:title" content="${routeMeta.title}" />`
        )
        .replace(
          /<meta property="og:description" content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${routeMeta.description}" />`
        )
        .replace(
          /<\/head>/,
          `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`
        )
        .replace(/<h1>[\s\S]*?<\/h1>/, `<h1>${routeMeta.h1}</h1>`);

      res.type('text/html').send(html);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
