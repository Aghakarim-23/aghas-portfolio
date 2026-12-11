// Small helpers shared by the love page sections.

export function HeartIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" {...props}>
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3.1 1.7-2 3.2-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21Z" />
    </svg>
  )
}

// Deterministic pseudo-random numbers, so decorative layouts are stable between renders.
export function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export function SectionTitle({ id, eyebrow, title, intro, tone = 'lilac' }) {
  const eyebrowColor = tone === 'pine' ? 'text-pine-300' : 'text-lilac-600'
  const titleColor = tone === 'pine' ? 'text-white' : 'text-lilac-950'
  const introColor = tone === 'pine' ? 'text-pine-100/80' : 'text-lilac-900/70'
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-5xl ${titleColor}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${introColor}`}>{intro}</p>}
    </header>
  )
}
