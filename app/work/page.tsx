import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import Divider from 'app/components/divider';
import { pageAlternates, person, projects } from 'app/profile';
import UnaConnectApp from '../../public/images/projects/unaconnect.png';
import InfodeckImage from '../../public/images/projects/infodeck-sage.png';
import KonvoyImage from '../../public/images/projects/konvoy.png';

export const metadata: Metadata = {
  title: 'Work',
  description:
    "Production systems Valentin Kao built, led or contributed to: UnaConnect IoT middleware at 2M devices, Cagn'Up FinTech payments, DealBreaker AI extraction, GitReviewed and Infodeck Sage.",
  alternates: pageAlternates('/work'),
};

const images: Record<string, StaticImageData> = {
  UnaConnect: UnaConnectApp,
  'Infodeck Sage': InfodeckImage,
  KegScan: KonvoyImage,
};

const videos: Record<string, string> = {
  GitReviewed:
    'https://www.youtube.com/embed/JTHSJTE8F_0?si=D9dw60B3orhxNdH4&controls=0',
};

export default function Page() {
  return (
    <section>
      <h1 className="font-bold text-2xl mb-4 tracking-tight">Work</h1>
      <p className="mb-8">
        Production systems I've built, led or contributed to, from IoT platforms at 2M-device
        scale to AI voice agents and FinTech apps handling real money.
      </p>

      <div className="space-y-10">
        {projects.map((project) => {
          const image = images[project.name];
          const video = videos[project.name];
          return (
            <div key={project.name}>
              <div className="flex items-baseline gap-3 mb-2">
                <Link href={project.link}>
                  <h2 className="font-medium text-neutral-900 dark:text-neutral-100">
                    {project.name}
                  </h2>
                </Link>
                <span className="text-neutral-500 dark:text-neutral-400 text-sm">
                  {project.type}
                </span>
              </div>

              <p className="mb-2">{project.description}</p>

              <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-4">
                Built at {project.company}
                {' · '}
                <Link
                  href={project.link}
                  className="text-blue-600 dark:text-blue-400"
                >
                  View project
                </Link>
              </p>

              {image && !video && (
                <Image
                  src={image}
                  alt={project.name}
                  width={280}
                  height={280}
                  className="rounded-lg"
                />
              )}

              {video && (
                <div className="aspect-video w-full max-w-4xl">
                  <iframe
                    className="w-full h-full rounded-lg"
                    src={video}
                    title={`${project.name} demo video`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Divider />

      <p>
        Building something where the business logic is hard? Email me at{' '}
        <a href={`mailto:${person.email}`}>{person.email}</a> or{' '}
        <Link href="/contact">get in touch</Link>.
      </p>
    </section>
  );
}
