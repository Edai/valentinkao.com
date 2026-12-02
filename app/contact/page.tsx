import type { Metadata } from 'next';
import { ContactContent } from 'app/components/contact-content';
import { pageAlternates, person } from 'app/profile';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact ${person.name}, ${person.headline} in Hong Kong. Projects, fractional CTO work, and CTO or Head of Engineering roles.`,
  alternates: pageAlternates('/contact'),
};

export default function Page() {
  return <ContactContent />;
}
