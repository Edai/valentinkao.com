import { pageMarkdown } from 'app/markdown';
import { absoluteUrl } from 'app/profile';

// Rendered per request: Vercel replaces the Vary header on prerendered
// output, and Markdown negotiation needs `Vary: Accept`.
export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path = [] } = await params;
  const pagePath = `/${path.join('/')}`;
  const body = pageMarkdown(pagePath);
  const headers = {
    'content-type': 'text/markdown; charset=utf-8',
    vary: 'Accept',
  };

  if (body === null) {
    return new Response(
      `# Not found\n\nThere is no page at ${pagePath}. See ${absoluteUrl('/llms.txt')} for an index of this site, or ${absoluteUrl('/sitemap.xml')}.\n`,
      { status: 404, headers },
    );
  }

  return new Response(body + '\n', {
    headers: {
      ...headers,
      link: `<${absoluteUrl(pagePath)}>; rel="canonical"`,
    },
  });
}
