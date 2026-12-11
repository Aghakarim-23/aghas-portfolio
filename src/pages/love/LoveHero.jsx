import { HeartIcon, seeded } from './shared.jsx'
import { couple } from '../../data/love.js'

const rand = seeded(7)
const HEARTS = Array.from({ length: 18 }, (_, i) => ({
  left: (i / 18) * 100 + rand() * 5,
  size: 12 + rand() * 26,
  duration: 10 + rand() * 10,
  delay: -rand() * 20,
  opacity: 0.35 + rand() * 0.5,
  tone: i % 3,
}))
const TONES = ['text-lilac-300', 'text-lilac-400', 'text-lilac-200']

export default function LoveHero() {
  return (
    <section
      aria-labelledby="love-title"
      className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-gradient-to-b from-lilac-100 via-lilac-50 to-white px-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[34rem] w-[50rem] max-w-[200vw] -translate-x-1/2 rounded-full bg-lilac-300/45 blur-3xl"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {HEARTS.map((h, i) => (
          <HeartIcon
            key={i}
            className={`love-heart absolute bottom-[-3rem] ${TONES[h.tone]}`}
            style={{
              left: `${h.left}%`,
              width: h.size,
              height: h.size,
              '--heart-duration': `${h.duration}s`,
              '--heart-delay': `${h.delay}s`,
              '--heart-opacity': h.opacity,
            }}
          />
        ))}
      </div>

      <div className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-lilac-300/70 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-lilac-700 backdrop-blur">
          <HeartIcon className="size-3.5 text-lilac-500" />
          Sevgi hekayəsi
        </p>
        <h1 id="love-title" className="mt-8 font-script text-6xl leading-tight text-lilac-900 sm:text-8xl lg:text-9xl">
          {couple.him}
          <span className="mx-3 inline-block align-middle text-lilac-400 sm:mx-5" aria-label="və">
            &amp;
          </span>
          <br className="sm:hidden" />
          {couple.her}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-lilac-900/75 sm:text-lg">{couple.tagline}</p>

        <a
          href="#hekaye"
          className="mt-12 inline-flex flex-col items-center gap-2 rounded-lg text-sm font-medium text-lilac-700 transition-colors hover:text-lilac-900"
        >
          Hekayəmizi oxu
          <svg viewBox="0 0 24 24" className="size-5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  )
}
