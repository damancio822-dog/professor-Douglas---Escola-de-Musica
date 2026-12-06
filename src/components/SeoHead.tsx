import {useEffect} from 'react';
import {SCHOOL_INFO} from '../config/siteConfig';
import {buildStructuredDataJsonLd, getSeoRoute} from '../data/seoRoutes';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({pathname}: {pathname: string}) {
  useEffect(() => {
    const route = getSeoRoute(pathname);
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${route.path === '/' ? '' : route.path}`;

    document.title = route.title;
    upsertMeta('name', 'description', route.description);
    upsertMeta('property', 'og:title', route.title);
    upsertMeta('property', 'og:description', route.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SCHOOL_INFO.name);
    upsertMeta('name', 'twitter:title', route.title);
    upsertMeta('name', 'twitter:description', route.description);
    upsertLink('canonical', canonicalUrl);

    // Optional Google Search Console verification tag when configured
    if (SCHOOL_INFO.integrations.searchConsoleVerification) {
      upsertMeta(
        'name',
        'google-site-verification',
        SCHOOL_INFO.integrations.searchConsoleVerification
      );
    }

    // Optional Google Analytics 4 script when configured (never inserts fake IDs)
    const gaId = SCHOOL_INFO.integrations.ga4MeasurementId;
    if (gaId && !document.getElementById('ga4-gtag-script')) {
      const script = document.createElement('script');
      script.id = 'ga4-gtag-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);

      const inline = document.createElement('script');
      inline.id = 'ga4-gtag-inline';
      inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
      document.head.appendChild(inline);
    }

    // Update Schema.org JSON-LD
    let ldScript = document.getElementById('school-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'school-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = buildStructuredDataJsonLd(route, origin);
  }, [pathname]);

  return null;
}
