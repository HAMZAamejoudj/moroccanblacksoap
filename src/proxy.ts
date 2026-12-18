import { NextResponse, type NextRequest } from 'next/server';

/**
 * Passes the URL's locale to the server as a request header so the 404 page (src/app/global-not-found.tsx)
 * can render in the visitor's language and direction. No redirects or rewrites happen here.
 */
export function proxy(req: NextRequest) {
  const seg = req.nextUrl.pathname.split('/')[1];
  const headers = new Headers(req.headers);
  headers.set('x-site-locale', ['en', 'fr', 'ar', 'de'].includes(seg) ? seg : 'en');
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/((?!_next/|api/|image/|og/|favicon.ico|icon|apple-icon|manifest|robots.txt|sitemap.xml).*)'],
};
