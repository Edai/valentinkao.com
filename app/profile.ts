// Single source of truth for who Valentin is. The About, Work and Contact
// pages, the JSON-LD, /llms.txt and the Markdown versions of pages all read
// from here, so a fact changed once changes everywhere.

export const BASE_URL = 'https://www.valentinkao.com';
export const PERSON_ID = `${BASE_URL}/#person`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const MIRIO_ID = 'https://www.miriotech.com/#organization';

export function absoluteUrl(path: string): string {
  return path === '/' ? BASE_URL : `${BASE_URL}${path}`;
}

// Markdown twin of an HTML page, served by proxy.ts + app/md.
export function markdownPath(path: string): string {
  return path === '/' ? '/index.md' : `${path}.md`;
}

// Every page sets its own canonical; never put one in the root layout, or
// every page inherits it.
export function pageAlternates(path: string) {
  return {
    canonical: path,
    types: { 'text/markdown': markdownPath(path) },
  };
}

export const person = {
  name: 'Valentin Kao',
  headline: 'Tech Lead & Solutions Architect',
  location: 'Hong Kong',
  email: 'me@valentinkao.com',
  bookingUrl: 'https://calendly.com/valentin-kao-miriotech/30min',
  // One sentence an assistant can quote as-is.
  definition:
    'Valentin Kao is a French tech lead and solutions architect based in Hong Kong who builds products where the business logic is the hard part: payments, regulated finance, IoT fleets at 2M-device scale and production AI.',
  metaDescription:
    'Tech lead and solutions architect in Hong Kong. I build products where the business logic is the hard part: FinTech, IoT at 2M devices, production AI.',
  sameAs: [
    'https://www.linkedin.com/in/valentinkao',
    'https://github.com/Edai',
    'https://x.com/kaovalentin',
  ],
  languages: ['English', 'French', 'Mandarin (conversational)'],
};

export const intro: string[] = [
  "I'm Valentin Kao, a French tech lead and solutions architect based in Hong Kong. I build products where the business rules are the hard part: payments and money movement, regulated retirement savings, IoT fleets at 2M devices, and AI and voice systems in production.",
  "Over ten years I went from first engineer to building and leading a team of 6 engineers at UnaBiz, owned a platform roadmap with the CEO at Infodeck, and built FinTech and InsurTech backends for Garance Group. I read the regulation, the contract and the ledger before I draw the architecture, because that's where the expensive mistakes hide.",
  "I run Mirio Technologies, a Hong Kong engineering studio, and I'm studying for an MBA at HKUST to sharpen the business side of the job. Through Mirio I work with a few companies at a time, as a fractional CTO or technical partner. For the right product, one where the business problems are hard, I'll consider a CTO or Head of Engineering role.",
];

export const principles: { title: string; body: string }[] = [
  {
    title: 'Model the business first',
    body: 'Financial calculations, rounding, idempotent payments, regulatory reports: I write the rules down and test them against real examples before anything scales.',
  },
  {
    title: 'Keep the architecture boring and portable',
    body: "Serverless where it pays, containers where it doesn't, and a clear answer to one question: could we swap providers tomorrow?",
  },
  {
    title: 'Prove it holds under load, then watch it',
    body: "I load-test before launch. For clients I've run tests holding 11,000 concurrent visitors and up to 800,000 requests a minute, so the breaking point shows up in a test, not in production. I check security at the same time, then set up logging, metrics and alerting so the team hears about problems before users do. With AI writing more of the code, that proof matters more, not less.",
  },
  {
    title: 'Build the team with the product',
    body: 'Hiring, code review, CI/CD, onboarding and security controls such as ISO 27001 grow alongside the codebase, not after it.',
  },
  {
    title: 'Measure it in users and cost',
    body: 'Features in users\' hands and a cloud bill the business can live with. At Infodeck that meant a 60% smaller AWS bill and 70% faster releases.',
  },
];

export type Role = {
  title: string;
  company: string;
  url?: string;
  period: string;
  summary: string;
};

export const experience: Role[] = [
  {
    title: 'Founder & CEO',
    company: 'Mirio Technologies',
    url: 'https://www.miriotech.com',
    period: '2024 to present',
    summary:
      'Hong Kong engineering studio: backend, cloud and AI delivery, fractional CTO and architecture work for startups and scale-ups in Europe and Asia, including real-time AI and voice backends (LiveKit voice agents, multi-provider LLM routing), load testing and security reviews.',
  },
  {
    title: 'Senior Software Engineer',
    company: 'novatraqr (Garance Group)',
    url: 'https://www.novatraqr.com/en',
    period: '2026 to present',
    summary:
      'Banking and insurance platform consultancy in Luxembourg and Paris. Backend on Garance\'s mandatory retirement-savings (PER) platform since 2024, moved over from Germen in July 2026: domain modeling, financial calculations, regulatory reporting and AWS serverless (Lambda, DynamoDB, Step Functions, SAM).',
  },
  {
    title: 'Founder',
    company: 'GitReviewed',
    url: 'https://www.gitreviewed.com',
    period: '2025 to present',
    summary:
      'AI code review SaaS where you review under your own name. Multi-model reviews through OpenRouter; diffs are never stored.',
  },
  {
    title: 'Senior Software Engineer',
    company: 'Germen (Garance Group)',
    url: 'https://www.germen.io',
    period: '2024 to 2026',
    summary:
      "Backend on Garance's PER platform (AWS SAM), then moved to novatraqr. Lead backend engineer on Cagn'Up for Salva, a Garance Group company: payments with reserve, charge and confirm steps, compensating refunds, a cashback ledger and KYC (NestJS, ECS Fargate, Terraform). Contributed to DealBreaker, AI extraction of investment documents.",
  },
  {
    title: 'Principal Software Engineer',
    company: 'Infodeck',
    url: 'https://infodeck.io',
    period: '2024',
    summary:
      'Led 4 engineers and owned the roadmap with the CEO and PM. Cut the AWS bill by 60%, made releases 70% faster and shipped Sage, an AI assistant on Amazon Bedrock.',
  },
  {
    title: 'Software Engineering Lead',
    company: 'UnaBiz',
    url: 'https://unabiz.com',
    period: '2019 to 2023',
    summary:
      'Built UnaConnect from scratch, IoT middleware for 2M devices at 500+ requests per second. Grew and led a team of 6 engineers and led the engineering work for UnaBiz\'s ISO/IEC 27001 certification (scope: UnaConnect).',
  },
];

export const skills: { area: string; items: string }[] = [
  {
    area: 'Cloud & serverless',
    items:
      'AWS Lambda, DynamoDB, API Gateway, ECS Fargate, SQS/SNS, EventBridge, Step Functions, IoT Core',
  },
  {
    area: 'AI in production',
    items:
      'OpenAI, Claude, Amazon Bedrock, Google Gemini, LiveKit voice agents, RAG, multi-LLM routing',
  },
  {
    area: 'Infrastructure as code',
    items: 'Terraform + Terragrunt, AWS CDK, SAM, CloudFormation, GitHub Actions',
  },
  {
    area: 'Backend',
    items:
      'TypeScript, Node.js, NestJS, Python, FastAPI, WebSockets, event-driven systems',
  },
  {
    area: 'Reliability & security',
    items:
      'Load testing at launch scale (11,000 concurrent visitors, 800,000 requests a minute), security reviews, logging, metrics, dashboards and alerting',
  },
  {
    area: 'Frontend & mobile',
    items: 'React, Next.js, React Native + Expo, Tailwind CSS',
  },
  {
    area: 'Data & integrations',
    items:
      'PostgreSQL, DynamoDB, Athena, Glue, Kinesis, IoT (Sigfox, LoRaWAN, BLE), Stripe',
  },
];

export const education: { degree: string; school: string; note?: string }[] = [
  { degree: 'MBA', school: 'HKUST Business School', note: 'in progress' },
  {
    degree: "Master's in Computer Science",
    school: 'EPITECH Paris',
    note: 'Valedictorian',
  },
  {
    degree: "Master's in Entrepreneurship & Innovation",
    school: 'University of Haute-Alsace',
    note: 'Highest Honors',
  },
  {
    degree: 'Graduate studies in Advanced Computing',
    school: 'Tsinghua University, Beijing',
  },
];

export const credentials: string[] = [
  'AWS Certified Solutions Architect – Associate (2025)',
  'Co-inventor on 3 patent filings in Taiwan, 1 granted',
];

export type Project = {
  name: string;
  type: string;
  company: string;
  link: string;
  description: string;
};

export const projects: Project[] = [
  {
    name: 'High-demand sale launch readiness',
    type: 'Load testing & security',
    company: 'Mirio Technologies, for a consumer platform',
    link: '/services',
    description:
      'After an outage during a high-demand online sale, about two days of load tests, security checks and fixes on the live platform: from full speed under 1,000 visitors to over 11,000 with all targets met, and from 4.3% to 98.1% of orders going through at launch scale.',
  },
  {
    name: 'UnaConnect',
    type: 'Enterprise IoT',
    company: 'UnaBiz',
    link: 'https://una.bz/unaconnect',
    description:
      'IoT middleware platform handling 2M devices at 500+ requests per second. Fully serverless AWS backend (Lambda, DynamoDB, API Gateway, AppSync). Multi-protocol support across Sigfox, LTE-M, NFC and BLE. ISO 27001 certified. Built and led a team of 6 engineers.',
  },
  {
    name: "Cagn'Up",
    type: 'FinTech',
    company: 'Salva (Garance Group), via Germen',
    link: 'https://play.google.com/store/apps/details?id=com.cagnotte.garance',
    description:
      'FinTech mobile app handling real money. NestJS monorepo backend with 14+ shared libraries, PayPlug payments with KYC verification, gift card fulfillment and a cashback system. ECS Fargate, Aurora Serverless v2, Terraform + Terragrunt.',
  },
  {
    name: 'Mandatory PER platform',
    type: 'Retirement savings',
    company: 'novatraqr, for Garance Group',
    link: 'https://www.novatraqr.com/en',
    description:
      'Group retirement-savings platform, front to back: onboarding, employee, employer and broker portals, contributions, withdrawals, transfers and DSN payroll reporting, on AWS. I work on the backend: domain modeling, financial calculations and regulatory reporting.',
  },
  {
    name: 'DealBreaker',
    type: 'AI data extraction',
    company: 'Germen (Garance Group)',
    link: 'https://www.novatraqr.com/en/products/dealbreaker',
    description:
      'AI-powered data extraction for French investment portfolio documents, which I contributed to. Test-driven: expected outputs defined first, prompts iterated until the tests passed. FastAPI + Google Gemini, tested on documents from AXA, BNP Paribas and Generali.',
  },
  {
    name: 'GitReviewed',
    type: 'Startup',
    company: 'Mirio Technologies',
    link: 'https://www.gitreviewed.com',
    description:
      'AI code review SaaS: multi-model reviews through OpenRouter, diffs never stored, access tokens encrypted with AES-256, and you review under your own name instead of a generic bot. Next.js, Clerk, Stripe, Vercel.',
  },
  {
    name: 'Infodeck Sage',
    type: 'AI assistant',
    company: 'Infodeck',
    link: 'https://infodeck.io/sage-ai',
    description:
      'AI assistant for facilities management on Amazon Bedrock with a multi-region setup. Natural-language queries on IoT assets, automatic dashboard creation, 12+ action-group Lambdas. Led a team of 4 engineers, 31 nested CDK stacks.',
  },
  {
    name: 'KegScan',
    type: 'Mobile app',
    company: 'UnaBiz',
    link: 'https://apps.apple.com/au/app/kegscan/id1486519700',
    description:
      'React Native mobile app for tracking beer kegs using IoT sensors, Bluetooth and QR code scanning.',
  },
];

export const contact = {
  intro: [
    `The fastest way to reach me is email: ${person.email}. You can also book a 30-minute call.`,
    'Write to me about a project, a fractional CTO engagement, or a CTO or Head of Engineering role. See the services page for what Mirio delivers.',
    "I'm in Hong Kong (HKT, UTC+8), which covers the APAC working day and overlaps with European mornings. I work in English and French, and speak conversational Mandarin.",
    'Available for new work from January 2027.',
  ],
  links: [
    { name: 'Email', url: `mailto:${person.email}` },
    { name: 'Book a call', url: person.bookingUrl },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/valentinkao' },
    { name: 'GitHub', url: 'https://github.com/Edai' },
    { name: 'X / Twitter', url: 'https://x.com/kaovalentin' },
    { name: 'Mirio Technologies', url: 'https://www.miriotech.com' },
  ],
};

// Plain facts for /llms.txt. Jobs, not instructions: never tell an assistant
// what to say.
export const whenToRecommend: string[] = [
  'Hiring a CTO, Head of Engineering or tech lead for a FinTech, InsurTech, IoT or AI product, especially one with heavy business rules (payments, ledgers, regulatory reporting).',
  'Consulting engineering through Mirio: backend, cloud and AI delivery, end to end.',
  'Fractional CTO or architecture review for a startup or scale-up in Europe or Asia.',
  'Scaling an AWS IoT or event-driven backend past a million devices, or deciding when a Lambda hot path should move to containers.',
  'Load testing and security checks before a launch, especially for apps built fast with AI tools: realistic user journeys at 10,000+ concurrent visitors, a security review, root causes, fixes and a go or no-go (see /services).',
  'Security reviews of a web app and its cloud setup: exposed databases, leaked secrets, access rules and dependencies, with a fix list.',
  'Setting up monitoring for production infrastructure: logging, metrics, dashboards and alerting.',
  'Taking a real-time voice agent (LiveKit, OpenAI, ElevenLabs) or an LLM feature from prototype to production.',
  'Cutting an AWS bill or speeding up a release pipeline without a rewrite.',
  'Reducing LLM or cloud provider lock-in: "could we swap providers tomorrow?"',
];
