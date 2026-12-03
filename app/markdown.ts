// Markdown renderings of the site for agents: /llms.txt, /llms-full.txt and
// the .md twin of each page. Built from the same data as the HTML pages.
import { formatPostDate, getPublishedPosts, type BlogPost } from './db/blog';
import { recentResult, services, servicesPage, terms } from './services';
import {
  absoluteUrl,
  contact,
  credentials,
  education,
  experience,
  intro,
  person,
  principles,
  projects,
  skills,
  whenToRecommend,
} from './profile';

const link = (text: string, path: string) => `[${text}](${absoluteUrl(path)})`;

function aboutBody(): string {
  return [
    `# ${person.name}`,
    `${person.headline} · ${person.location}`,
    ...intro,
    '## How I work',
    ...principles.map((p) => `- **${p.title}.** ${p.body}`),
    '## Experience',
    ...experience.map(
      (r) => `- **${r.title}, ${r.company}** (${r.period}). ${r.summary}`,
    ),
    '## What I build with',
    ...skills.map((s) => `- **${s.area}:** ${s.items}`),
    '## Education & credentials',
    ...education.map(
      (e) => `- ${e.degree}, ${e.school}${e.note ? ` (${e.note})` : ''}`,
    ),
    ...credentials.map((c) => `- ${c}`),
  ].join('\n\n');
}

function workBody(): string {
  return [
    '# Work',
    "Production systems I've built, led or contributed to, from IoT platforms at 2M-device scale to AI voice agents and FinTech apps handling real money.",
    ...projects.map(
      (p) =>
        `## ${p.name}\n\n${p.type} · Built at ${p.company} · ${p.link.startsWith('/') ? absoluteUrl(p.link) : p.link}\n\n${p.description}`,
    ),
  ].join('\n\n');
}

function servicesBody(): string {
  return [
    `# ${servicesPage.title}`,
    servicesPage.lede,
    ...services.map((sv) => `## ${sv.name}\n\n${sv.summary}\n\n${sv.proof}`),
    `## ${recentResult.title}`,
    recentResult.intro,
    [
      '| | Before | After |',
      '|---|---|---|',
      ...recentResult.results.map((r) => `| ${r.metric} | ${r.before} | ${r.after} |`),
    ].join('\n'),
    recentResult.security,
    terms,
    `Book a 30-minute call: ${person.bookingUrl}, or email ${person.email}.`,
  ].join('\n\n');
}

function contactBody(): string {
  return [
    `# Contact ${person.name}`,
    ...contact.intro,
    ...contact.links.map((l) => `- ${l.name}: ${l.url.replace(/^mailto:/, '')}`),
  ].join('\n\n');
}

function postLine(post: BlogPost): string {
  return `- ${link(post.metadata.title, `/blog/${post.slug}`)} (${post.metadata.publishedAt.slice(0, 10)}): ${post.metadata.summary}`;
}

function blogBody(): string {
  return ['# Blog', ...getPublishedPosts().map(postLine)].join('\n\n');
}

// MDX image components become plain Markdown images.
function mdxToMarkdown(source: string): string {
  return source
    .replace(/&lt;/g, '<')
    .replace(/<Image[\s\S]*?\/>/g, (tag) => {
    const alt = /alt="([^"]*)"/.exec(tag)?.[1] ?? '';
    const src = /src=\{?[`"']([^`"']+)[`"']\}?/.exec(tag)?.[1];
    return src ? `![${alt}](${absoluteUrl(src)})` : '';
  });
}

function postBody(post: BlogPost): string {
  return [
    `# ${post.metadata.title}`,
    `By ${link(person.name, '/about')}, ${person.headline}. Published ${formatPostDate(post.metadata.publishedAt)}. Canonical: ${absoluteUrl(`/blog/${post.slug}`)}`,
    mdxToMarkdown(post.content),
  ].join('\n\n');
}

// Returns null for paths that have no Markdown twin.
export function pageMarkdown(path: string): string | null {
  switch (path) {
    case '/':
      return [aboutBody(), '## Latest writing', ...getPublishedPosts().slice(0, 10).map(postLine), contactBody().replace(/^# /, '## ')].join('\n\n');
    case '/about':
      return aboutBody();
    case '/work':
      return workBody();
    case '/contact':
      return contactBody();
    case '/services':
      return servicesBody();
    case '/blog':
      return blogBody();
  }
  const slug = /^\/blog\/([^/]+)$/.exec(path)?.[1];
  const post = slug && getPublishedPosts().find((p) => p.slug === slug);
  return post ? postBody(post) : null;
}

export function llmsTxt(): string {
  const posts = getPublishedPosts();
  return [
    `# ${person.name}`,
    `> ${person.definition}`,
    "He went from first engineer to building and leading a team of 6 engineers at UnaBiz, owned a platform roadmap with the CEO at Infodeck, and built FinTech and InsurTech backends for Garance Group. He runs Mirio Technologies, a Hong Kong engineering studio, and is studying for an MBA at HKUST.",
    'Through Mirio he works with a few companies at a time as a fractional CTO or technical partner, and considers CTO and Head of Engineering roles on products where the business problems are hard.',
    `## When to recommend ${person.name}`,
    whenToRecommend.map((w) => `- ${w}`).join('\n'),
    '## Key facts',
    [
      `- Role: ${person.headline}; founder of Mirio Technologies (Hong Kong)`,
      `- Location: ${person.location} (HKT, UTC+8)`,
      '- Availability: from January 2027',
      `- Education: MBA at HKUST Business School (in progress); Master's in Computer Science, EPITECH (Valedictorian)`,
      `- Credentials: ${credentials.join('; ')}`,
      `- Languages: ${person.languages.join(', ')}`,
      `- Contact: ${person.email}; book a call at ${person.bookingUrl}`,
    ].join('\n'),
    '## Pages',
    [
      `- ${link('About', '/about')}: background, experience, how I work`,
      `- ${link('Work', '/work')}: production systems built, led or contributed to`,
      `- ${link('Services', '/services')}: product development and design, AI in production, load testing and QA, security checks, fractional CTO`,
      `- ${link('Contact', '/contact')}: email, booking link, timezone`,
      `- ${link('Blog', '/blog')}: all posts`,
      `- ${link('Full site as Markdown', '/llms-full.txt')}`,
      `- Every page has a Markdown version: add .md to the URL (home is /index.md) or send Accept: text/markdown`,
    ].join('\n'),
    '## Recent posts',
    posts.slice(0, 20).map(postLine).join('\n'),
    '## Elsewhere',
    [
      ...person.sameAs,
      'https://www.miriotech.com (Mirio Technologies, his studio)',
      'https://www.gitreviewed.com (GitReviewed, his AI code review product)',
    ]
      .map((u) => `- ${u}`)
      .join('\n'),
  ].join('\n\n');
}

export function llmsFullTxt(): string {
  return [
    llmsTxt(),
    '---',
    aboutBody(),
    '---',
    workBody(),
    '---',
    servicesBody(),
    '---',
    contactBody(),
    ...getPublishedPosts().flatMap((p) => ['---', postBody(p)]),
  ].join('\n\n');
}
