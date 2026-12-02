import type { Metadata } from 'next';
import { AboutContent } from 'app/components/about-content';
import { JsonLd } from 'app/components/json-ld';
import { pageAlternates, person } from 'app/profile';
import { graph, profilePageNode } from 'app/structured-data';

export const metadata: Metadata = {
  title: { absolute: `About ${person.name}, ${person.headline}` },
  description: person.definition,
  alternates: pageAlternates('/about'),
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(profilePageNode('/about'))} />
      <AboutContent />
    </>
  );
}
