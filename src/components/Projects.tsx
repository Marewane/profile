import { Section } from './Section'

const projects = [
  {
    name: 'Project One',
    description:
      'Full-stack application with authentication, dashboard, and API integration built for real users.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    link: '#',
  },
  {
    name: 'Project Two',
    description:
      'Responsive landing page with animations, optimized for performance and SEO.',
    tech: ['Next.js', 'Tailwind CSS'],
    link: '#',
  },
  {
    name: 'Project Three',
    description:
      'API service with clean architecture, testing, and CI/CD pipeline.',
    tech: ['TypeScript', 'Express', 'Jest'],
    link: '#',
  },
]

export function Projects() {
  return (
    <Section id="projects" title="Projects" eyebrow="Selected work">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-5 text-sm text-slate-200"
          >
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-slate-50">{project.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {project.description}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <ul className="flex flex-wrap gap-2 text-[11px] text-slate-300">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-slate-700/80 px-2 py-0.5 text-[11px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {project.link && project.link !== '#' && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300"
                >
                  View project
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
