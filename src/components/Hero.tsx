import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-800/60 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.25),_transparent_55%)]" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-4 py-24 md:flex-row md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Full-Stack Developer
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl lg:text-5xl">
            Crafting reliable web experiences from idea to production.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
            I build end-to-end web applications with clean architecture, modern tooling, and a
            strong focus on performance and developer experience.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-5 py-2 font-medium text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slate-700 px-5 py-2 font-medium text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              Contact me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex-1"
        >
          <div className="relative mx-auto h-52 w-52 rounded-3xl border border-slate-700/60 bg-slate-900/80 p-6 shadow-xl shadow-cyan-500/20 md:h-60 md:w-60">
            <div className="absolute inset-2 rounded-2xl bg-gradient-to-br from-cyan-400/20 via-transparent to-fuchsia-500/20" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-cyan-300/90">Available for work</p>
                <p className="mt-1 text-lg font-semibold text-slate-50">Your Name</p>
                <p className="text-xs text-slate-300">Full-Stack Developer</p>
              </div>
              <div className="space-y-2 text-xs text-slate-300">
                <p className="flex items-center justify-between">
                  <span>Experience</span>
                  <span className="font-semibold text-slate-50">2+ years</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Tech stack</span>
                  <span className="font-semibold text-slate-50">React • Node.js</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
