import type { Metadata } from 'next';
import Link from 'next/link';
import { formatPostDate, getPublishedPosts } from 'app/db/blog';
import { pageAlternates, person } from 'app/profile';
import ViewCounter from './view-counter';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Blog',
  description: `${person.name} on engineering leadership, AWS and serverless architecture, IoT at scale, and running AI in production.`,
  alternates: pageAlternates('/blog'),
};

export function BlogList({ limit }: { limit?: number }) {
  const posts = getPublishedPosts();
  const shown = limit ? posts.slice(0, limit) : posts;

  return (
    <div>
      {shown.map((post) => (
        <Link
          key={post.slug}
          className="flex flex-col space-y-1 mb-4"
          href={`/blog/${post.slug}`}
        >
          <div className="w-full flex flex-col">
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              {formatPostDate(post.metadata.publishedAt)}
            </p>
            <p className="text-neutral-900 dark:text-neutral-100 tracking-tight">
              {post.metadata.title}
            </p>
            <ViewCounter slug={post.slug} />
          </div>
        </Link>
      ))}
      {limit && posts.length > limit && (
        <Link href="/blog" className="text-blue-600 dark:text-blue-400">
          All {posts.length} posts
        </Link>
      )}
    </div>
  );
}

export default function BlogPage() {
  return (
    <section>
      <h1 className="font-bold text-2xl mb-4 tracking-tight">Blog</h1>
      <p className="mb-8">
        Notes on leading engineering teams, AWS and serverless architecture,
        IoT at scale and running AI in production, mostly from things I've
        shipped or broken.
      </p>
      <BlogList />
    </section>
  );
}
