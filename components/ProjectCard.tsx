import Image from 'next/image';
import Link from 'next/link';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import type { Project } from '@/data/projects';
import { withBase } from '@/lib/runtime';

const secondaryLink = 'inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-text-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export function ProjectCard({ project }: { project: Project }) {
  const isPublished = project.status === 'published';

  return (
    <SpotlightCard>
      {project.image && (
        <div className="m-2.5 mb-0 overflow-hidden rounded-xl border border-border bg-bg-elevated">
          <div className="relative aspect-[16/10]">
            <Image
              src={withBase(project.image)}
              alt={`${project.title} project screenshot`}
              fill
              unoptimized
              className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        </div>
      )}

      <div className="relative z-10 flex grow flex-col px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
            {project.category}
          </p>
          {project.status === 'coming-soon' && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-bg-elevated px-2.5 py-0.5 text-xs text-text-primary">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-500" />
              In progress
            </span>
          )}
        </div>
        <h3 className="mt-2 font-heading text-xl font-bold leading-tight tracking-tight text-text-primary sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {project.shortDescription}
        </p>

        {project.technologies.length > 0 && (
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-full border border-border bg-bg-secondary px-2.5 py-1 text-xs text-text-secondary">
                {tech}
              </li>
            ))}
          </ul>
        )}

        {isPublished && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-3">
            <Link
              href={`/work/${project.slug}`}
              aria-label={`View project: ${project.title}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-bg-elevated px-3.5 text-sm font-semibold text-text-primary transition-colors hover:bg-accent hover:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View project <span aria-hidden="true">&rarr;</span>
            </Link>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={secondaryLink} aria-label={`Live demo: ${project.title}`}>
                Live demo <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={secondaryLink} aria-label={`GitHub: ${project.title}`}>
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
