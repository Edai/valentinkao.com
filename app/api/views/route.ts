import { NextResponse } from 'next/server';
import { getBlogPosts } from 'app/db/blog';

type ViewRow = { slug: string; count: number };

async function db() {
  if (!process.env.POSTGRES_URL) return null;
  const { sql } = await import('app/db/postgres');
  return sql;
}

export async function GET() {
  try {
    const sql = await db();
    if (!sql) return NextResponse.json([]);
    const rows = await sql<ViewRow[]>`SELECT slug, count FROM views`;
    return NextResponse.json(
      rows.map((r) => ({ slug: r.slug, count: Number(r.count) })),
      { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' } },
    );
  } catch (error) {
    console.error('views GET failed', error);
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  let slug: unknown;
  try {
    ({ slug } = (await request.json()) as { slug?: unknown });
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }
  // Only count real posts, so the table can't be filled with junk slugs.
  if (
    typeof slug !== 'string' ||
    !getBlogPosts().some((post) => post.slug === slug)
  ) {
    return NextResponse.json({ error: 'unknown slug' }, { status: 404 });
  }
  try {
    const sql = await db();
    if (sql) {
      await sql`
        INSERT INTO views (slug, count)
        VALUES (${slug}, 1)
        ON CONFLICT (slug)
        DO UPDATE SET count = views.count + 1
      `;
    }
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('views POST failed', error);
    return new NextResponse(null, { status: 204 });
  }
}
