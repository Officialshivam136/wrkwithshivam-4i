import { Container } from '@/components/ui/Container';
import { HeroProject } from '@/components/HeroProject';
import { ProjectCard } from '@/components/ProjectCard';
import { getFeaturedProjects } from '@/data/projects';

export function Projects() {
  const featured = getFeaturedProjects();
  const flagship = featured.find((project) => project.hero);
  const projects = [
    ...featured.filter((project) => !project.hero && project.status === 'published'),
    ...featured.filter((project) => !project.hero && project.status === 'coming-soon'),
  ];

  return (
    <section id="work" aria-labelledby="work-title" className="work-section scroll-mt-16 border-y border-border bg-bg-secondary py-20 sm:py-24 lg:py-32">
      <Container>
        <header className="mb-10 grid gap-4 sm:mb-12 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,20rem)] sm:items-end sm:gap-8">
          <h2 id="work-title" className="font-heading text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.045em] text-text-primary">
            Selected <span className="text-accent">work</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-text-secondary sm:pb-1 sm:text-base">
            Websites, stores, and products built for real users.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {flagship && (
          <div className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10">
            <HeroProject project={flagship} />
          </div>
        )}
      </Container>
    </section>
  );
}
