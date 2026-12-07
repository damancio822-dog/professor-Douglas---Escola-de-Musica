import 'dotenv/config';
import compression from 'compression';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {
  SEO_ROUTES,
  buildStructuredDataJsonLd,
  getSeoRoute,
} from './src/data/seoRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const SCHOOL_ADDRESS_QUERY =
  'Rua Ernesto Gonçalves, 97, Jardim São Luís, Itapevi, SP, Brasil';

interface CachedGeocode {
  lat: number;
  lng: number;
  formattedAddress: string;
  fetchedAt: number;
}

// Respeita limite máximo de cache (< 30 dias; renova a cada 12h em memória)
const CACHE_TTL_MS = 12 * 60 * 60 * 1000;
let cachedGeocode: CachedGeocode | null = null;

function getMapsApiKey(): string {
  return (
    process.env.GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function resolveBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured !== 'MY_APP_URL') {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.get('host');
  return host ? `${proto}://${host}` : '';
}

function injectRouteSeoIntoHtml(
  template: string,
  reqPath: string,
  baseUrl: string
): string {
  const route = getSeoRoute(reqPath);
  const canonicalUrl = `${baseUrl}${route.path === '/' ? '' : route.path}`;
  const jsonLd = buildStructuredDataJsonLd(route, baseUrl || 'https://professordouglas.mus.br');

  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const gscCode = (process.env.VITE_GSC_VERIFICATION || '').trim();
  const ga4Id = (process.env.VITE_GA4_MEASUREMENT_ID || '').trim();

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const seoHeadAdditions = [
    canonicalUrl ? `<link rel="canonical" href="${safeCanonical}" />` : '',
    canonicalUrl ? `<meta property="og:url" content="${safeCanonical}" />` : '',
    gscCode
      ? `<meta name="google-site-verification" content="${escapeHtml(gscCode)}" />`
      : '',
    ga4Id
      ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtml(ga4Id)}');</script>`
      : '',
    `<script id="school-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');

  const noscriptBlock = `<noscript>
      <main style="max-width:760px;margin:2rem auto;padding:0 1rem;font-family:sans-serif;color:#1e293b;">
        <h1>${escapeHtml(route.h1)}</h1>
        <p>${escapeHtml(route.noscriptSummary)}</p>
        <p>Endereço: Rua Ernesto Gonçalves, 97, Jardim São Luís, Itapevi - SP, Brasil (Referência: placa azul de Aulas de Música).</p>
        <p>WhatsApp: (11) 97763-5491</p>
      </main>
    </noscript>`;

  html = html
    .replace('<!--SEO_HEAD_PLACEHOLDER-->', seoHeadAdditions)
    .replace('<!--SEO_NOSCRIPT_PLACEHOLDER-->', noscriptBlock);

  return html;
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use(compression());

  app.get('/health', (_req, res) => {
    res.status(200).type('text/plain').send('ok');
  });

  // Robots.txt para indexação e associação com Search Console
  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const sitemapLine = baseUrl ? `Sitemap: ${baseUrl}/sitemap.xml\n` : '';
    res
      .type('text/plain; charset=utf-8')
      .send(`User-agent: *\nAllow: /\n${sitemapLine}`);
  });

  // Sitemap XML dinâmico com todas as páginas institucionais e dos 10 instrumentos
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req) || 'http://localhost:3000';
    const urls = SEO_ROUTES.map((route) => {
      const loc = `${baseUrl}${route.path === '/' ? '' : route.path}`;
      return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`;
    }).join('\n');

    res
      .type('application/xml; charset=utf-8')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  // Configuração pública do mapa para o cliente React (@vis.gl/react-google-maps)
  app.get('/api/maps/config', (_req, res) => {
    res.json({apiKey: getMapsApiKey()});
  });

  // Geocodificação server-side (evita CF1 CORS Trap e respeita zero dados inventados)
  app.get('/api/maps/geocode-school', async (_req, res) => {
    const apiKey = getMapsApiKey();
    if (!apiKey) {
      res.status(503).json({error: 'Maps API key unavailable'});
      return;
    }

    if (cachedGeocode && Date.now() - cachedGeocode.fetchedAt < CACHE_TTL_MS) {
      res.json({
        location: {lat: cachedGeocode.lat, lng: cachedGeocode.lng},
        formattedAddress: cachedGeocode.formattedAddress,
      });
      return;
    }

    try {
      // 1. Geocoding API v4 endpoint (com headers recomendados)
      const v4Url = `https://geocode.googleapis.com/v4/geocode/address/${encodeURIComponent(
        SCHOOL_ADDRESS_QUERY
      )}?regionCode=BR&languageCode=pt-BR`;
      const v4Resp = await fetch(v4Url, {
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'results.placeId,results.location,results.formattedAddress',
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
      });

      if (v4Resp.status === 429) {
        res.status(200).json({quotaExceeded: true});
        return;
      }

      if (v4Resp.ok) {
        const v4Data = (await v4Resp.json()) as {
          results?: Array<{
            location?: {latitude?: number; longitude?: number};
            formattedAddress?: string;
          }>;
        };
        const first = v4Data.results?.[0];
        if (
          first?.location?.latitude !== undefined &&
          first?.location?.longitude !== undefined
        ) {
          cachedGeocode = {
            lat: first.location.latitude,
            lng: first.location.longitude,
            formattedAddress: first.formattedAddress || SCHOOL_ADDRESS_QUERY,
            fetchedAt: Date.now(),
          };
          res.json({
            location: {lat: cachedGeocode.lat, lng: cachedGeocode.lng},
            formattedAddress: cachedGeocode.formattedAddress,
          });
          return;
        }
      }

      // 2. Fallback para Places API (New) Text Search caso Geocoding v4 não esteja habilitado na chave
      const placesResp = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'places.location,places.formattedAddress',
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
        body: JSON.stringify({
          textQuery: SCHOOL_ADDRESS_QUERY,
          languageCode: 'pt-BR',
          regionCode: 'BR',
        }),
      });

      if (placesResp.status === 429) {
        res.status(200).json({quotaExceeded: true});
        return;
      }

      if (placesResp.ok) {
        const placesData = (await placesResp.json()) as {
          places?: Array<{
            location?: {latitude?: number; longitude?: number};
            formattedAddress?: string;
          }>;
        };
        const firstPlace = placesData.places?.[0];
        if (
          firstPlace?.location?.latitude !== undefined &&
          firstPlace?.location?.longitude !== undefined
        ) {
          cachedGeocode = {
            lat: firstPlace.location.latitude,
            lng: firstPlace.location.longitude,
            formattedAddress: firstPlace.formattedAddress || SCHOOL_ADDRESS_QUERY,
            fetchedAt: Date.now(),
          };
          res.json({
            location: {lat: cachedGeocode.lat, lng: cachedGeocode.lng},
            formattedAddress: cachedGeocode.formattedAddress,
          });
          return;
        }
      }

      // 3. Fallback Geocoding REST JSON padrão
      const legacyUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        SCHOOL_ADDRESS_QUERY
      )}&language=pt-BR&region=br&key=${encodeURIComponent(apiKey)}`;
      const legacyResp = await fetch(legacyUrl);
      if (legacyResp.status === 429) {
        res.status(200).json({quotaExceeded: true});
        return;
      }
      if (legacyResp.ok) {
        const legacyData = (await legacyResp.json()) as {
          status?: string;
          results?: Array<{
            geometry?: {location?: {lat: number; lng: number}};
            formatted_address?: string;
          }>;
        };
        if (legacyData.status === 'OVER_QUERY_LIMIT') {
          res.status(200).json({quotaExceeded: true});
          return;
        }
        const firstLegacy = legacyData.results?.[0];
        if (firstLegacy?.geometry?.location) {
          cachedGeocode = {
            lat: firstLegacy.geometry.location.lat,
            lng: firstLegacy.geometry.location.lng,
            formattedAddress: firstLegacy.formatted_address || SCHOOL_ADDRESS_QUERY,
            fetchedAt: Date.now(),
          };
          res.json({
            location: {lat: cachedGeocode.lat, lng: cachedGeocode.lng},
            formattedAddress: cachedGeocode.formattedAddress,
          });
          return;
        }
      }

      res.status(502).json({error: 'Unable to geocode school address'});
    } catch {
      res.status(502).json({error: 'Geocoding request failed'});
    }
  });

  if (!isProd) {
    app.use(
      '/assets/aistudio',
      express.static(path.resolve(__dirname, 'public/assets/aistudio'), {
        setHeaders: (res, filePath) => {
          if (/\.mpeg$/i.test(filePath)) {
            res.setHeader('Content-Type', 'audio/mpeg');
          }
        },
      })
    );

    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
        const transformed = await vite.transformIndexHtml(url, rawTemplate);
        const routePath = req.originalUrl.split('?')[0] || '/';
        const html = injectRouteSeoIntoHtml(
          transformed,
          routePath,
          resolveBaseUrl(req)
        );
        res.status(200).set({'Content-Type': 'text/html; charset=utf-8'}).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distHtmlPath = path.resolve(distDir, 'index.html');
    let cachedDistTemplate: string | null = fs.existsSync(distHtmlPath)
      ? fs.readFileSync(distHtmlPath, 'utf-8')
      : null;

    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          if (/\.mpeg$/i.test(filePath)) {
            res.setHeader('Content-Type', 'audio/mpeg');
          }
          if (/[/\\]assets[/\\][^/\\]+\.(?:js|css)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(?:jpg|jpeg|png|webp|avif|svg|mp4|mp3|mpeg|woff2)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      })
    );

    app.get('*', (req, res) => {
      if (!cachedDistTemplate) {
        cachedDistTemplate = fs.readFileSync(distHtmlPath, 'utf-8');
      }
      const html = injectRouteSeoIntoHtml(
        cachedDistTemplate,
        req.path,
        resolveBaseUrl(req)
      );
      res
        .status(200)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
        })
        .end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Professor Douglas — Escola de Música server running on port ${PORT}`);
  });
}

startServer();
