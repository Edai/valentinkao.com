import { NextResponse, type NextRequest } from 'next/server';

// Serves the Markdown twin of a page (app/md) for `/page.md` URLs and for
// requests that prefer `Accept: text/markdown`. Browsers keep getting HTML.
function prefersMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const types = accept.split(',').map((part) => part.split(';')[0].trim());
  const md = types.indexOf('text/markdown');
  const html = types.indexOf('text/html');
  return md !== -1 && (html === -1 || md < html);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let target: string | null = null;

  if (pathname.endsWith('.md')) {
    target = pathname === '/index.md' ? '/md' : `/md${pathname.slice(0, -3)}`;
  } else if (prefersMarkdown(request.headers.get('accept'))) {
    target = pathname === '/' ? '/md' : `/md${pathname}`;
  }

  if (!target) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  // Vercel drops the route handler's Vary on prerendered output; set it here.
  const response = NextResponse.rewrite(url);
  response.headers.set('vary', 'Accept');
  return response;
}

export const config = {
  // Every page path; static assets, API and Next internals are skipped.
  matcher: [
    '/((?!_next/|api/|md/|.*\\.(?:png|jpe?g|gif|svg|ico|webp|css|js|map|txt|xml|woff2?|ttf)$).*)',
  ],
};
