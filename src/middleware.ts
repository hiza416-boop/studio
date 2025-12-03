import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';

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
    ].some(p => pathname.endsWith(p)) || pathname.startsWith('/_next/') || pathname.startsWith('/api/')
  ) {
    return;
  }
    
  const pathnameHasLocale = i18n.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
     return;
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

    