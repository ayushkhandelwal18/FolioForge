import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import MotionReveal from './MotionReveal.jsx';

export default function ProjectsSection({ projects }) {
  if (!Array.isArray(projects) || projects.length === 0) return null;

  return (
    <section id="projects" className="scroll-mt-20 border-t border-[var(--border)] py-12 sm:py-16">
      <MotionReveal>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          Projects
        </h2>
      </MotionReveal>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {projects.map((project, index) => {
          const primaryUrl = project.demoUrl || project.repoUrl || '';
          const hasBothLinks = Boolean(project.repoUrl && project.demoUrl);

          return (
            <MotionReveal key={`${project.title}-${index}`} delay={index * 0.04} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/60">
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    {primaryUrl ? (
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="wrap-anywhere group inline-flex items-center gap-1.5 text-base font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent-text)]"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-faint)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]" />
                      </a>
                    ) : (
                      <h3 className="wrap-anywhere text-base font-semibold text-[var(--text)]">
                        {project.title}
                      </h3>
                    )}
                  </div>

                  {project.description && (
                    <p className="wrap-anywhere mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.description}
                    </p>
                  )}

                  {Array.isArray(project.points) && project.points.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.points.map((point, pIdx) => (
                        <li key={pIdx} className="wrap-anywhere flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-faint)]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 space-y-3">
                  {Array.isArray(project.tech) && project.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="wrap-anywhere rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-medium text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {(hasBothLinks || project.repoUrl || project.demoUrl) && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
