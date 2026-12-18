import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectDomain, type ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

const DOMAINS: ('All' | ProjectDomain)[] = [
  'All',
  'Research',
  'Security & DevOps',
  'SDK & Open Source',
  'Mobile & Apps',
  'Web & Bio',
];

export function ProjectsSection() {
  const [domain, setDomain] = useState<'All' | ProjectDomain>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const filtered =
    domain === 'All' ? PROJECTS : PROJECTS.filter((project) => project.domain === domain);

  return (
    <section
      id="projects"
      className="relative border-y py-16 sm:py-24"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg-soft)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-mono-tech text-xs font-medium uppercase tracking-widest"
              style={{ color: 'var(--teal)' }}
            >
              02 // Selected Work & Apps
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Projects, SDKs & Research
            </h2>
          </div>
          <p className="max-w-md text-sm" style={{ color: 'var(--ink-muted)' }}>
            Click any card to explore details, architecture notes, and direct links to live apps,
            packages, repositories, and papers.
          </p>
        </div>

        {/* Filter pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {DOMAINS.map((d) => {
            const active = domain === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDomain(d)}
                className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                style={{
                  borderColor: active ? 'var(--teal)' : 'var(--border)',
                  backgroundColor: active ? 'var(--teal-soft)' : 'var(--surface)',
                  color: active ? 'var(--teal)' : 'var(--ink-muted)',
                }}
              >
                {d}
              </button>
            );
          })}
        </div>

        {/* Bento grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {filtered.map((project) => {
            const isFeatured = project.featured && domain === 'All';
            return (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`card-surface card-surface-hover group flex cursor-pointer flex-col overflow-hidden rounded-2xl ${
                  isFeatured ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div
                  className={`eng-grid border-b ${isFeatured ? 'h-40' : 'h-28'}`}
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg-soft)',
                  }}
                >
                  <ProjectVisual kind={project.visual} />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wide"
                      style={{
                        backgroundColor: isFeatured ? 'var(--accent-soft)' : 'var(--teal-soft)',
                        color: isFeatured ? 'var(--accent)' : 'var(--teal)',
                      }}
                    >
                      {project.domain}
                    </span>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-3 flex items-start justify-between gap-2 font-display text-lg font-bold leading-snug">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--ink-subtle)' }}
                    />
                  </h3>

                  <p className="mt-0.5 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    {project.organization}
                  </p>

                  <p
                    className="mt-2.5 flex-1 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {project.tagline}
                  </p>

                  {project.subApps && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.subApps.map((app) => (
                        <span
                          key={app.name}
                          className="rounded-md border px-2 py-0.5 text-[11px] font-medium"
                          style={{
                            borderColor: 'var(--border-strong)',
                            backgroundColor: 'var(--bg-soft)',
                            color: 'var(--ink)',
                          }}
                        >
                          {app.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, isFeatured ? 5 : 3).map((t) => (
                        <span
                          key={t}
                          className="font-mono-tech text-[10.5px]"
                          style={{ color: 'var(--ink-subtle)' }}
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-tech text-[11px] font-medium" style={{ color: 'var(--teal)' }}>
                      {project.links.length} link{project.links.length === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="card-surface max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="eng-grid relative h-44 border-b"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg-soft)',
              }}
            >
              <ProjectVisual kind={activeProject.visual} />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project dialog"
                className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                >
                  {activeProject.domain}
                </span>
                <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-subtle)' }}>
                  {activeProject.period}
                </span>
                {activeProject.impact && (
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono-tech text-[11px]"
                    style={{
                      backgroundColor: 'var(--teal-soft)',
                      color: 'var(--teal)',
                    }}
                  >
                    {activeProject.impact}
                  </span>
                )}
              </div>

              <h3 id="project-modal-title" className="mt-3 font-display text-2xl font-bold">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent)' }}>
                {activeProject.organization}
              </p>

              <p
                className="mt-4 text-sm leading-relaxed"
                style={{ color: 'var(--ink-muted)' }}
              >
                {activeProject.description}
              </p>

              <h4 className="mt-5 font-mono-tech text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-subtle)' }}>
                Key Contributions
              </h4>
              <ul className="mt-2 space-y-2 text-sm" style={{ color: 'var(--ink-muted)' }}>
                {activeProject.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 leading-relaxed">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {activeProject.subApps && (
                <div className="mt-5">
                  <h4
                    className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    Shipped Applications
                  </h4>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {activeProject.subApps.map((app) => (
                      <div
                        key={app.name}
                        className="rounded-xl border p-3"
                        style={{
                          borderColor: 'var(--border)',
                          backgroundColor: 'var(--bg-soft)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="font-display text-sm font-semibold">{app.name}</span>
                            {app.status && (
                              <span
                                className="rounded-full px-1.5 py-0.5 font-mono-tech text-[9.5px] uppercase"
                                style={{
                                  backgroundColor:
                                    app.status === 'active'
                                      ? 'var(--sage-soft)'
                                      : 'var(--surface)',
                                  color:
                                    app.status === 'active'
                                      ? 'var(--sage)'
                                      : 'var(--ink-subtle)',
                                }}
                              >
                                {app.status}
                              </span>
                            )}
                          </div>
                          {app.url && (
                            <a
                              href={app.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium"
                              style={{ color: 'var(--teal)' }}
                            >
                              Visit <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <p className="mt-0.5 font-mono-tech text-[10.5px]" style={{ color: 'var(--accent)' }}>
                          {app.stack}
                        </p>
                        <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                          {app.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border px-2.5 py-1 font-mono-tech text-[11px]"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg-soft)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {activeProject.links.length > 0 && (
                <div
                  className="mt-6 flex flex-wrap gap-2 border-t pt-4"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {activeProject.links.map((link) => (
                    <a
                      key={link.url + link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      {link.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
