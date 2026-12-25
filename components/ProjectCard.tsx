import Image from 'next/image';
import Link from 'next/link';
import { CardContainer, CardBody, CardItem } from '@/components/3d/Card3D';
import type { Project } from '@/data/projects';
import { withBase } from '@/lib/runtime';

const secondaryLink =
  'inline-flex min-h-10 items-center gap-1.5 rounded-sm font-mono text-xs uppercase tracking-[0.08em] text-text-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export function ProjectCard({ project }: { project: Project }) {
  const isPublished = project.status === 'published';

  return (
    <CardContainer maxTilt={10} cursorLabel={isPublished ? 'OPEN' : 'SOON'}>
      <CardBody className="glass-3d flex flex-col rounded-2xl p-0 transition-colors hover:border-accent/50">
        {project.image && (
          <CardItem translateZ={42} className="m-3 mb-0">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080a10] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[16/10]">
                <Image
                  src={withBase(project.image)}
                  alt={`${project.title} project screenshot`}
                  fill
                  unoptimized
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </CardItem>
        )}

        <div className="relative z-10 flex grow flex-col p-6">
          <CardItem translateZ={22} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              {project.category}
            </p>
            {project.status === 'coming-soon' && (
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-400" />
                In progress
              </span>
            )}
          </CardItem>

          <CardItem translateZ={30}>
            <h3 className="mt-2 font-display text-3xl font-normal leading-none tracking-[0.02em] text-text-primary uppercase sm:text-[2.1rem]">
              {project.title}
            </h3>
          </CardItem>

          <CardItem translateZ={18}>
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
              {project.shortDescription}
            </p>
          </CardItem>

          {project.technologies.length > 0 && (
            <CardItem translateZ={16} className="mt-auto pt-5">
              <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border-light bg-bg-primary/50 px-2.5 py-1 font-mono text-[10px] text-text-secondary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </CardItem>
          )}

          {isPublished && (
            <CardItem
              translateZ={28}
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4"
            >
              <Link
                href={`/work/${project.slug}`}
                aria-label={`View project: ${project.title}`}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-4 text-xs font-semibold tracking-wide text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                View project <span aria-hidden="true">&rarr;</span>
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE"
                  className={secondaryLink}
                  aria-label={`Live demo: ${project.title}`}
                >
                  Live demo <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE"
                  className={secondaryLink}
                  aria-label={`GitHub: ${project.title}`}
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              )}
            </CardItem>
          )}
        </div>
      </CardBody>
    </CardContainer>
  );
}
