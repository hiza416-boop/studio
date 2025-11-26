import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';

// Define slug mappings between languages
const slugMappings: { [lang: string]: { [slug: string]: string } } = {
  'ca': {
    'servicios': 'serveis',
    'services': 'serveis',
    'flota': 'flota',
    'fleet': 'flota',
    'sobre-nosotros': 'sobre-nosaltres',
    'about-us': 'sobre-nosaltres',
    'cobertura': 'cobertura',
    'coverage': 'cobertura',
    'ventajas': 'avantatges',
    'advantages': 'avantatges',
    'contacto': 'contacte',
    'contact': 'contacte',
  },
  'es': {
    'serveis': 'servicios',
    'services': 'servicios',
    'flota': 'flota',
    'fleet': 'flota',
    'sobre-nosaltres': 'sobre-nosotros',
    'about-us': 'sobre-nosotros',
    'cobertura': 'cobertura',
    'coverage': 'cobertura',
    'avantatges': 'ventajas',
    'advantages': 'ventajas',
    'contacte': 'contacto',
    'contact': 'contacto',
  },
  'en': {
    'serveis': 'services',
    'servicios': 'services',
    'flota': 'fleet',
    'sobre-nosaltres': 'about-us',
    'sobre-nosotros': 'about-us',
    'cobertura': 'coverage',
    'avantatges': 'advantages',
    'ventajas': 'advantages',
    'contacte': 'contact',
    'contacto': 'contact',
  },
};

function getRedirectedPathname(newLocale: string, pathname: string) {
    if (pathname === '/') {
        return `/${newLocale}`;
    }

    const segments = pathname.split('/');
    const currentLocale = segments[1];
    const pageSlug = segments[2];

    if (!pageSlug) {
      return `/${newLocale}`
    }

    // Default to the same slug if no mapping is found (e.g. for blog posts)
    let newSlug = pageSlug;

    if (slugMappings[newLocale] && slugMappings[newLocale][pageSlug]) {
      newSlug = slugMappings[newLocale][pageSlug];
    } else {
       for (const lang in slugMappings) {
            const langSlugs = Object.entries(slugMappings[lang]);
            const found = langSlugs.find(([, translatedSlug]) => translatedSlug === pageSlug);
            if (found && slugMappings[newLocale][found[0]]) {
                newSlug = slugMappings[newLocale][found[0]];
                break;
            }
       }
    }
  
    segments[1] = newLocale;
    segments[2] = newSlug;
    
    return segments.join('/');
}


export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Ignore static files and specific paths
  if (
    [
      '/manifest.json',
      '/favicon.ico',
      '/LOGOTRANSIBERIA.JPG',
      '/RUTABLOG.JPG',
      '/logo.png',
    ].includes(pathname) || pathname.startsWith('/_next/') || pathname.startsWith('/api/')
  ) {
    return;
  }
    
  const pathnameHasLocale = i18n.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
     const locale = pathname.split('/')[1];
     if (locale.length === 2 && i18n.locales.includes(locale as any)) {
         return;
     }
  };

  // Redirect to the default locale
  const url = request.nextUrl.clone();
  url.pathname = `/${i18n.defaultLocale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next) and api routes
    '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
  ],
};
