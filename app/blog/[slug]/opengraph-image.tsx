import { ImageResponse } from 'next/og';
import { getBlogPosts } from 'app/db/blog';
import { person } from 'app/profile';

export const alt = 'Blog post by Valentin Kao';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPosts().find((p) => p.slug === slug);
  const title = post?.metadata.title ?? person.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#111010',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 70 ? 54 : 64,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 28,
            color: '#a3a3a3',
          }}
        >
          <span>{`${person.name} · ${person.headline}`}</span>
          <span>valentinkao.com</span>
        </div>
      </div>
    ),
    size,
  );
}
