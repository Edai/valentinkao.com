import { llmsTxt } from 'app/markdown';

export const revalidate = 3600;

export function GET() {
  return new Response(llmsTxt() + '\n', {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
