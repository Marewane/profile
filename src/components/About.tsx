import { Section } from './Section'

export function About() {
  return (
    <Section id="about" title="About" eyebrow="Background">
      <div className="space-y-4 text-sm leading-relaxed text-slate-300 md:text-base">
        <p>
          I am a full-stack developer who enjoys turning ideas into production-ready products. I
          work across the stack, from designing REST/GraphQL APIs to building rich, interactive
          frontends.
        </p>
        <p>
          My focus is on clean architecture, maintainable code, and thoughtful UX. I care about
          shipping features quickly without sacrificing reliability or long-term flexibility.
        </p>
      </div>
    </Section>
  )
}
