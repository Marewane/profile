import { Section } from './Section'

const EMAIL = 'you@example.com'

export function Contact() {
  return (
    <Section id="contact" title="Contact" eyebrow="Let's talk">
      <div className="flex flex-col gap-6 text-sm text-slate-300 md:flex-row md:items-center md:justify-between md:text-base">
        <div className="max-w-xl">
          <p>
            Have an opportunity, project, or idea you want to discuss? I'm open to freelance work,
            full-time roles, and collaborations.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 text-sm md:items-end">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-cyan-400 px-5 py-2 font-medium text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
          >
            Email me
          </a>
          <p className="text-xs text-slate-400">Or connect via your preferred platform.</p>
        </div>
      </div>
    </Section>
  )
}
