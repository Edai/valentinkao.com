import type { MetadataRoute } from 'next';
import { absoluteUrl } from 'app/profile';

// One wildcard rule. A named allowlist would silently shut out agent search
// crawlers we haven't listed. Add named groups only for deliberate opt-outs.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
