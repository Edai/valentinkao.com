import type { Metadata } from 'next';
import { AboutContent } from './components/about-content';
import { ContactContent } from './components/contact-content';
import Divider from './components/divider';
import { pageAlternates } from './profile';
import { BlogList } from './blog/page';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: pageAlternates('/'),
};

export default function Page() {
  return (
    <section>
      <AboutContent />
      <Divider />
      <h2 className="font-bold text-xl mb-4 tracking-tight">Latest writing</h2>
      <BlogList limit={10} />
      <Divider />
      <h2 className="font-bold text-xl mb-4 tracking-tight">Contact</h2>
      <ContactContent heading={false} />
    </section>
  );
}
