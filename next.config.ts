import postgres from 'postgres';

export const sql = postgres(process.env.POSTGRES_URL!, {
  ssl: 'allow',
});

// Flip per event: decides where the NFC tag (/hi) sends people
const hiRedirectsToInstagram = false;

const nextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  transpilePackages: ['next-mdx-remote'],
  // The per-request Markdown route reads posts from content/ at runtime.
  outputFileTracingIncludes: {
    '/md/[[...path]]': ['./content/**/*'],
  },
  async redirects() {
    return [
      {
        source: '/blog/2026-04-02-cognitive-dark-forest-open-source',
        destination: '/blog/2026-04-03-cognitive-dark-forest-open-source',
        permanent: true,
      },
      {
        source: '/blog/2026-04-03-claude-code-auto-mode-permission-model',
        destination: '/blog/2026-04-04-claude-code-auto-mode-permission-model',
        permanent: true,
      },
      { source: '/collections', destination: '/', permanent: true },
      { source: '/launch-readiness', destination: '/services', permanent: true },
      {
        // NFC tag target: never cached by phones, so the destination can change without rewriting the tag
        source: '/hi',
        destination: hiRedirectsToInstagram
          ? 'https://www.instagram.com/valentin.kao/'
          : 'https://www.linkedin.com/in/valentinkao/',
        permanent: false,
      },
    ];
  },
  headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

const ContentSecurityPolicy = `
    default-src 'self' vercel.live;
    script-src 'self' 'unsafe-eval' 'unsafe-inline' cdn.vercel-insights.com vercel.live va.vercel-scripts.com;
    style-src 'self' 'unsafe-inline';
    img-src * blob: data:;
    media-src 'none';
    connect-src *;
    font-src 'self' data:;
    frame-src 'self' *.codesandbox.io vercel.live *.youtube.com youtube.com;
`;

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

export default nextConfig;
