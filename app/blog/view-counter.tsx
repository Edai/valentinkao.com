'use client';

import { useEffect, useState } from 'react';

type ViewRow = { slug: string; count: number };

// One request per page load, shared by every counter on the page.
let viewsRequest: Promise<ViewRow[]> | null = null;

function loadViews(): Promise<ViewRow[]> {
  viewsRequest ??= fetch('/api/views')
    .then((res) => (res.ok ? (res.json() as Promise<ViewRow[]>) : []))
    .catch(() => []);
  return viewsRequest;
}

// Fetched in the browser so blog pages stay static and cacheable.
export default function ViewCounter({
  slug,
  track = false,
}: {
  slug: string;
  track?: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    if (track) {
      fetch('/api/views', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ slug }),
      }).catch(() => {});
    }
    loadViews().then((rows) => {
      if (cancelled) return;
      const row = rows.find((r) => r.slug === slug);
      setCount(Number(row?.count ?? 0) + (track ? 1 : 0));
    });
    return () => {
      cancelled = true;
    };
  }, [slug, track]);

  return (
    <p className="text-neutral-600 dark:text-neutral-400 min-h-5">
      {count > 0 ? `${count.toLocaleString()} views` : ''}
    </p>
  );
}
