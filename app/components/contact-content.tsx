import { contact, person } from 'app/profile';

export function ContactContent({ heading = true }: { heading?: boolean }) {
  return (
    <section>
      {heading && (
        <h1 className="font-bold text-2xl mb-4 tracking-tight">
          Contact {person.name}
        </h1>
      )}
      {contact.intro.map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className="mb-4">
          {paragraph}
        </p>
      ))}
      <p className="prose prose-neutral dark:prose-invert">
        {contact.links.map((link, index) => (
          <span key={link.name}>
            <a
              href={link.url}
              target={link.url.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              {link.name}
            </a>
            {index < contact.links.length - 1 && ' | '}
          </span>
        ))}
      </p>
    </section>
  );
}
