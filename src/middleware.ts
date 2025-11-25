import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['ca', 'es', 'en'];
const defaultLocale = 'ca';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect to the default locale
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next) and api routes
    '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
  ],
};
