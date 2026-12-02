import Image from 'next/image';
import Link from 'next/link';
import Divider from 'app/components/divider';
import ProfileImage from '../me.png';
import {
  credentials,
  education,
  experience,
  intro,
  person,
  principles,
  skills,
} from 'app/profile';

export function AboutContent() {
  return (
    <section>
      <div className="flex flex-col-reverse lg:flex-row items-start gap-8">
        <div className="flex-1">
          <h1 className="font-bold text-2xl mb-1 tracking-tight">
            {person.name}
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 mb-4">
            {person.headline} · {person.location}
          </p>
          {intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="mb-4">
              {paragraph}
            </p>
          ))}
          <p>
            When I'm not building software, I'm recharging with Muay Thai,
            lifting, or running.
          </p>
        </div>
        <div className="shrink-0">
          <Image
            alt="Valentin Kao"
            src={ProfileImage}
            width={200}
            height={200}
            className="rounded-2xl"
            priority
          />
        </div>
      </div>

      <Divider />

      <h2 className="font-bold text-xl mb-4 tracking-tight">How I work</h2>
      {principles.map((p) => (
        <p key={p.title} className="mb-2">
          <strong>{p.title}.</strong> {p.body}
        </p>
      ))}

      <Divider />

      <h2 className="font-bold text-xl mb-4 tracking-tight">Experience</h2>
      {experience.map((role) => (
        <div key={`${role.company}-${role.title}`} className="mb-3">
          <strong>{role.title}</strong>
          {' at '}
          {role.url ? (
            <a href={role.url} className="text-blue-600 dark:text-blue-400">
              {role.company}
            </a>
          ) : (
            role.company
          )}
          <span className="text-neutral-500 dark:text-neutral-400 text-sm">
            {' · '}
            {role.period}
          </span>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm">
            {role.summary}
          </p>
        </div>
      ))}

      <Divider />

      <h2 className="font-bold text-xl mb-4 tracking-tight">What I build with</h2>
      {skills.map((s) => (
        <p key={s.area} className="mb-2">
          <strong>{s.area}:</strong> {s.items}
        </p>
      ))}

      <Divider />

      <h2 className="font-bold text-xl mb-4 tracking-tight">
        Education & credentials
      </h2>
      {education.map((e) => (
        <div key={e.school} className="mb-2">
          <strong>{e.degree}</strong>
          {', '}
          {e.school}
          {e.note && (
            <span className="text-neutral-500 dark:text-neutral-400">
              {` (${e.note})`}
            </span>
          )}
        </div>
      ))}
      {credentials.map((c) => (
        <div key={c} className="mb-2">
          {c}
        </div>
      ))}

      <Divider />

      <p>
        Building something where the business logic is hard? Email me at{' '}
        <a href={`mailto:${person.email}`}>{person.email}</a>, see{' '}
        <Link href="/contact">how to reach me</Link>, or check out my{' '}
        <Link href="/work">work</Link>.
      </p>
    </section>
  );
}
