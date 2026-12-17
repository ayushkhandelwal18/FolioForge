import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import ClampText from './ClampText.jsx';
import HorizontalSlider from './HorizontalSlider.jsx';
import MotionReveal from './MotionReveal.jsx';
import SurfaceCard from './SurfaceCard.jsx';

function ProjectCard({ project }) {
  const [showAllPoints, setShowAllPoints] = useState(false);
  const primaryUrl = project.demoUrl || project.repoUrl || '';
  const hasLinks = Boolean(project.repoUrl || project.demoUrl);
  const points = Array.isArray(project.points) ? project.points : [];
  const visiblePoints = showAllPoints ? points : points.slice(0, 2);

  return (
    <SurfaceCard as="article" interactive className="flex h-full flex-col justify-between">
      <div className="min-w-0">
        {primaryUrl ? (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noreferrer"
            className="wrap-anywhere group inline-flex items-center gap-1.5 text-lg font-semibold text-[var(--text)] transition-colors hover:text-[var(--primary)]"
          >
            <span className="font-heading">{project.title}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--primary)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : (
          <h3 className="wrap-anywhere text-lg font-semibold text-[var(--text)]">
            {project.title}
          </h3>
        )}

        {project.description && (
          <ClampText
            text={project.description}
            maxChars={140}
            className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]"
          />
        )}

        {points.length > 0 && (
          <div className="mt-3">
            <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {visiblePoints.map((point, pIdx) => (
                <li key={pIdx} className="wrap-anywhere flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--highlight)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {points.length > 2 && (
              <button
                type="button"
                onClick={() => setShowAllPoints((prev) => !prev)}
                className="mt-1.5 cursor-pointer text-xs font-semibold text-[var(--primary)] hover:underline"
              >
                {showAllPoints ? 'Show less' : `Read more (${points.length - 2} more)`}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 space-y-4">
        {Array.isArray(project.tech) && project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="wrap-anywhere rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {hasLinks && (
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Github className="h-3.5 w-3.5 text-[var(--primary)]" />
                <span>GitHub</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live</span>
              </a>
            )}
          </div>
        )}
      </div>
    </SurfaceCard>
  );
}

export default function ProjectsSection({ projects, githubProfileUrl = '' }) {
  if (!Array.isArray(projects) || projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-20"
    >
      <div className="container-page">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--highlight)]">
            Projects
          </p>
        </MotionReveal>

        <div className="mt-6">
          <HorizontalSlider
            items={projects}
            label="Projects"
            getKey={(project, idx) => `${project.title}-${idx}`}
            renderItem={(project) => <ProjectCard project={project} />}
          />
        </div>

        {githubProfileUrl && (
          <div className="mt-6">
            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              <span>More projects on GitHub &rarr;</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
