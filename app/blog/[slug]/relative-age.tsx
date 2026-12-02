'use client';

import { useEffect, useState } from 'react';

// Computed in the browser: a "3d ago" rendered on the server would force the
// whole post to render on every request.
export function RelativeAge({ date }: { date: string }) {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const published = new Date(`${date.slice(0, 10)}T00:00:00`).getTime();
    const days = Math.floor((Date.now() - published) / 86_400_000);
    if (days < 1) setLabel('today');
    else if (days < 7) setLabel(`${days}d ago`);
    else if (days < 30) setLabel(`${Math.floor(days / 7)}w ago`);
    else if (days < 365) setLabel(`${Math.floor(days / 30)}mo ago`);
    else setLabel(`${Math.floor(days / 365)}y ago`);
  }, [date]);

  return label ? <span>{` (${label})`}</span> : null;
}
