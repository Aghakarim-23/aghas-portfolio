import Container from './Container.jsx'
import { ArrowRightIcon } from './Icons.jsx'
import { site } from '../data/site.js'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* soft icy-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[28rem] w-[44rem] max-w-[200vw] -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-200/60 via-sky-100/50 to-transparent blur-3xl"
      />
      <Container className="pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-32">
        <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/70 px-3 py-1 text-xs font-medium text-sky-800">
          <span className="size-1.5 rounded-full bg-sky-500" aria-hidden="true" />
          Yeni layihələr üçün açığam
        </p>

        <h1
          id="hero-title"
          className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
        >
          Salam, mən {site.name}.{' '}
          <span className="text-sky-700">{site.role}</span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{site.bio}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-900/10 transition-colors hover:bg-sky-800"
          >
            Layihələrə bax
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50"
          >
            Əlaqə saxla
          </a>
        </div>
      </Container>
    </section>
  )
}
