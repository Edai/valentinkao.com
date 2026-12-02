import type { MetadataRoute } from 'next';
import { getPublishedPosts } from 'app/db/blog';
import { absoluteUrl } from 'app/profile';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const latest = posts[0]?.metadata.publishedAt;

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: latest },
    { url: absoluteUrl('/about') },
    { url: absoluteUrl('/work') },
    { url: absoluteUrl('/services') },
    { url: absoluteUrl('/contact') },
    { url: absoluteUrl('/blog'), lastModified: latest },
  ];

  const blogs: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.metadata.publishedAt,
  }));

  return [...pages, ...blogs];
}
