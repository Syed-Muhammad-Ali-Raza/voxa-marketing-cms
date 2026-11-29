import { useEffect } from 'react';
import {
  DEFAULT_DESCRIPTION,
  OG_IMAGE_PATH,
  SITE_NAME,
  absoluteUrl,
  assetUrl,
  routeUrl,
} from '../lib/seo';

type StructuredData = Record<string, unknown> | Array<Record<string, unknown>>;

interface SeoOptions {
  title: string;
  description?: string;
  path?: string;
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  robots?: string;
  structuredData?: StructuredData;
}

type MetaAttribute = 'name' | 'property';

function setMeta(attribute: MetaAttribute, key: string, content?: string): void {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!content) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  if (element.content !== content) element.content = content;
}

function setCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }

  if (element.href !== href) element.href = href;
}

function setPageSchema(json: string): void {
  let element = document.getElementById('voxa-page-schema') as HTMLScriptElement | null;

  if (!json) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = 'voxa-page-schema';
    document.head.appendChild(element);
  }

  if (element.textContent !== json) element.textContent = json;
}

/** Keep document title, meta tags, canonical URL, and page schema in sync per route. */
export function useSeo(options: SeoOptions): void {
  const {
    title,
    description = DEFAULT_DESCRIPTION,
    path = '/',
    type = 'website',
    image = OG_IMAGE_PATH,
    publishedTime,
    modifiedTime,
    robots = 'index,follow',
    structuredData,
  } = options;

  const schemaJson = structuredData ? JSON.stringify(structuredData) : '';
  const imageUrl = /^https?:\/\//.test(image) ? image : absoluteUrl(assetUrl(image));

  useEffect(() => {
    const fullTitle = title.includes(` | ${SITE_NAME}`) ? title : `${title} | ${SITE_NAME}`;
    const canonicalUrl = routeUrl(path);

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', robots);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', `${SITE_NAME} preview image`);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('property', 'article:published_time', publishedTime);
    setMeta('property', 'article:modified_time', modifiedTime);
    setCanonical(canonicalUrl);
    setPageSchema(schemaJson);
  }, [
    title,
    description,
    path,
    type,
    imageUrl,
    publishedTime,
    modifiedTime,
    robots,
    schemaJson,
  ]);
}
