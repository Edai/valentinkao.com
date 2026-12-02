import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CustomMDX } from 'app/components/mdx';
import { JsonLd } from 'app/components/json-ld';
import { formatPostDate, getBlogPosts } from 'app/db/blog';
import { absoluteUrl, markdownPath, person } from 'app/profile';
import { blogPostingNode, graph } from 'app/structured-data';
import ViewCounter from '../view-counter';
import { RelativeAge } from './relative-age';

export const revalidate = 3600;

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

function findPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) {
    return;
  }

  const { title, publishedAt: publishedTime, summary: description } =
    post.metadata;
  const path = `/blog/${post.slug}`;

  return {
    title,
    description,
    authors: [{ name: person.name, url: absoluteUrl('/about') }],
    alternates: {
      canonical: path,
      types: { 'text/markdown': markdownPath(path) },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      authors: [absoluteUrl('/about')],
      url: absoluteUrl(path),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = findPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <section>
      <JsonLd
        data={graph(
          blogPostingNode({
            slug: post.slug,
            title: post.metadata.title,
            summary: post.metadata.summary,
            publishedAt: post.metadata.publishedAt,
          }),
        )}
      />
      <h1 className="title font-medium text-2xl max-w-[650px]">
        {post.metadata.title}
      </h1>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm max-w-[650px]">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          <time dateTime={post.metadata.publishedAt.slice(0, 10)}>
            {formatPostDate(post.metadata.publishedAt)}
          </time>
          <RelativeAge date={post.metadata.publishedAt} />
          {' · '}
          <Link href="/about">{person.name}</Link>
        </p>
        <ViewCounter slug={post.slug} track />
      </div>
      <article className="prose prose-quoteless prose-neutral dark:prose-invert">
        <CustomMDX source={post.content} />
      </article>
      <aside className="mt-12 pt-6 border-t border-neutral-200 dark:border-neutral-800 text-sm text-neutral-600 dark:text-neutral-400 max-w-[650px]">
        <p>
          Written by <Link href="/about">{person.name}</Link>,{' '}
          {person.headline.toLowerCase()} in Hong Kong. I lead engineering on
          products where the business logic is the hard part: FinTech, IoT at
          2M-device scale and production AI.{' '}
          <Link href="/contact">Get in touch</Link>.
        </p>
      </aside>
    </section>
  );
}
