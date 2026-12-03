// Services offered through Mirio Technologies. One source for the /services
// page, its Markdown twin and the PDF. The load-test result comes from the
// October 2026 mission recap; the client stays anonymous.

export const servicesPage = {
  path: '/services',
  title: 'Services',
  metaTitle: 'Services: product development, load testing, QA and security checks',
  description:
    'Product development and design, AI in production, load testing and QA, security checks and fractional CTO work, through Mirio Technologies in Hong Kong.',
  lede: 'Through Mirio Technologies, my studio in Hong Kong, we take products from idea to production and keep them standing under load. We work with startups and scale-ups in Europe and Asia.',
};

export type Service = { name: string; summary: string; proof: string };

export const services: Service[] = [
  {
    name: 'Product development and design',
    summary:
      'We design and build web and mobile products end to end: backend, cloud, web and mobile apps, from first version to production.',
    proof: 'An IoT platform for 2M devices, a FinTech app handling real money, and GitReviewed, our own SaaS.',
  },
  {
    name: 'AI in production',
    summary:
      'Voice agents, LLM features and AI assistants, built to run reliably and at a cost you can predict.',
    proof: 'Production voice agents, an AI assistant for facilities management, and AI code review with multi-model routing.',
  },
  {
    name: 'Load testing and QA',
    summary:
      'We test your app at launch scale, fix what breaks with your team and retest until it passes. Automated tests and release checks keep it that way.',
    proof: 'A platform that crashed under real traffic went from under 1,000 to over 11,000 visitors at full speed.',
  },
  {
    name: 'Security checks',
    summary:
      'A review of what an attacker can reach: open databases, exposed secrets, weak access rules and vulnerable dependencies. Each issue is ranked, with its fix.',
    proof: 'Found a database reachable from the internet on a live platform, before its relaunch.',
  },
  {
    name: 'Fractional CTO',
    summary:
      'Architecture, cloud costs, delivery process and hiring, part-time or for a defined period.',
    proof: 'Cut an AWS bill by 60% and made releases 70% faster. Built and led a team of 6 engineers.',
  },
];

export const recentResult = {
  title: 'Recent result: load testing and QA',
  intro:
    'A consumer platform crashed during a high-demand online sale. In about two days of testing and fixes:',
  results: [
    { metric: 'Visitors served at full speed', before: 'Under 1,000', after: 'Over 11,000' },
    { metric: 'Orders completed', before: '4.3%', after: '98.1%' },
    { metric: 'Order response time', before: '29.9 s', after: '0.85 s' },
    { metric: 'Page response time', before: '30 s', after: '0.2 s' },
  ],
  security:
    'The security check also found the database reachable from the internet. It was flagged with a fix before the relaunch. No breach was found.',
};

export const terms = 'Fixed price or monthly, agreed after a 30-minute call.';
