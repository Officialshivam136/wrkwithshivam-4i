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
    <section id="work" aria-labelledby="work-title" className="work-section relative scroll-mt-16 border-y border-border py-20 sm:py-24 lg:py-32">
      <Container>
        <header className="mb-12 grid gap-4 sm:mb-14 sm:grid-cols-[minmax(0,1fr)_minmax(14rem,22rem)] sm:items-end sm:gap-8">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
              Ch. 02 · Selected Work
            </p>
            <h2 id="work-title" className="font-display text-[clamp(3.1rem,8vw,6.2rem)] font-normal leading-[0.88] tracking-[0.02em] text-text-primary uppercase">
              Featured <span className="font-serif text-[0.95em] italic font-normal lowercase text-accent">projects</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-text-secondary sm:pb-1 sm:text-base">
            Interactive 3D cards — hover to lift each layer in perspective.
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
