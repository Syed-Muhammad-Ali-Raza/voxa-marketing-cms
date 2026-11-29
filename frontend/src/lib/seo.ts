export const SITE_NAME = 'Voxa';

export const SITE_URL = 'https://syed-muhammad-ali-raza.github.io/voxa-marketing-cms/';

export const DEFAULT_DESCRIPTION =
  'Voxa answers calls with natural AI voice agents, books the next step, and hands off to your team with full context. Available on phone, web, and WhatsApp.';

export const OG_IMAGE_PATH = '/og-image.png';

const basePath = import.meta.env.BASE_URL || '/';

/** Resolve a public asset against the Vite base path (repo subpath on Pages). */
export function assetUrl(path: string): string {
  return `${basePath.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

/** Turn a site-relative path into the canonical production URL. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.replace(/^\//, '')}`;
}

/** Build a canonical URL for a router path such as /features or /blog/my-post. */
export function routeUrl(routePath = '/'): string {
  const cleanPath = routePath === '/' ? '' : routePath.replace(/^\//, '');
  return `${SITE_URL}${cleanPath}`;
}
