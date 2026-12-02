import { llmsFullTxt } from 'app/markdown';

export const revalidate = 3600;

export function GET() {
  return new Response(llmsFullTxt() + '\n', {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
