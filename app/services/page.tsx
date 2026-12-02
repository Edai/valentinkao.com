import type { Metadata } from 'next';
import Divider from 'app/components/divider';
import { JsonLd } from 'app/components/json-ld';
import { PERSON_ID, absoluteUrl, pageAlternates, person } from 'app/profile';
import { recentResult, services, servicesPage, terms } from 'app/services';
import { graph } from 'app/structured-data';

export const metadata: Metadata = {
  title: { absolute: servicesPage.metaTitle },
  description: servicesPage.description,
  alternates: pageAlternates(servicesPage.path),
};

const serviceNodes = services.map((s, i) => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(servicesPage.path)}#service-${i + 1}`,
  name: s.name,
  description: s.summary,
  url: absoluteUrl(servicesPage.path),
  provider: { '@id': PERSON_ID },
  areaServed: ['Asia', 'Europe'],
}));

const h2 = 'font-bold text-xl mb-3 tracking-tight';

function BookCall({ label }: { label: string }) {
  return (
    <p>
      <a
        href={person.bookingUrl}
        className="text-blue-600 dark:text-blue-400"
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
      {' or email '}
      <a href={`mailto:${person.email}`}>{person.email}</a>.
    </p>
  );
}

export default function Page() {
  return (
    <section>
      <JsonLd data={graph(...serviceNodes)} />
      <h1 className="font-bold text-2xl mb-4 tracking-tight">
        {servicesPage.title}
      </h1>
      <p className="mb-4">{servicesPage.lede}</p>
      <BookCall label="Book a 30-minute call" />

      <Divider />

      {services.map((s) => (
        <div key={s.name} className="mb-6">
          <h2 className="font-bold text-lg mb-1 tracking-tight">{s.name}</h2>
          <p className="mb-1">{s.summary}</p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {s.proof}
          </p>
        </div>
      ))}

      <Divider />

      <h2 className={h2}>{recentResult.title}</h2>
      <p className="mb-3">{recentResult.intro}</p>
      <table
        className="w-full text-sm border-collapse mb-3"
        style={{ display: 'table', whiteSpace: 'normal', maxWidth: '100%' }}
      >
        <thead>
          <tr className="text-left border-b border-neutral-300 dark:border-neutral-700">
            <th className="py-2 pr-3 font-semibold"></th>
            <th className="py-2 pr-3 font-semibold">Before</th>
            <th className="py-2 font-semibold">After</th>
          </tr>
        </thead>
        <tbody>
          {recentResult.results.map((r) => (
            <tr
              key={r.metric}
              className="border-b border-neutral-200 dark:border-neutral-800"
            >
              <td className="py-2 pr-3">{r.metric}</td>
              <td className="py-2 pr-3 text-neutral-500 dark:text-neutral-400">
                {r.before}
              </td>
              <td className="py-2 font-semibold">{r.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{recentResult.security}</p>

      <Divider />

      <p className="mb-4">{terms}</p>
      <BookCall label="Book a 30-minute call" />
    </section>
  );
}
