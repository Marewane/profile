import { Section } from './Section'
import type { IconType } from 'react-icons'
import { FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa'
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiTestinglibrary,
  SiPostgresql,
  SiGithubactions,
} from 'react-icons/si'
import { MdArchitecture } from 'react-icons/md'
import { TbApi } from 'react-icons/tb'

const skillIcons: Record<string, IconType> = {
  React: FaReact,
  TypeScript: SiTypescript,
  'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss,
  'Node.js': FaNodeJs,
  Express: SiExpress,
  'REST APIs': TbApi,
  'SQL / NoSQL': SiPostgresql,
  'Git & GitHub': FaGitAlt,
  Testing: SiTestinglibrary,
  'CI/CD': SiGithubactions,
  'Clean Architecture': MdArchitecture,
}

const skills = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'SQL / NoSQL'],
  },
  {
    category: 'Tools & Practices',
    items: ['Git & GitHub', 'Testing', 'CI/CD', 'Clean Architecture'],
  },
]

export function Skills() {
  return (
    <Section id="skills" title="Skills" eyebrow="What I use">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 text-sm text-slate-200"
          >
            <h3 className="text-sm font-semibold text-slate-50">{group.category}</h3>
            <ul className="mt-3 space-y-1 text-xs text-slate-300">
              {group.items.map((item) => {
                const Icon = skillIcons[item]
                return (
                  <li key={item} className="flex items-center gap-2">
                    {Icon && <Icon className="h-4 w-4 text-cyan-400" />}
                    <span>{item}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
