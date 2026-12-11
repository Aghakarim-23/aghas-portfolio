import { useEffect, useState } from 'react'
import { SectionTitle, seeded } from './shared.jsx'

const rand = seeded(42)
const TREES = Array.from({ length: 18 }, (_, i) => ({
  left: (i / 18) * 100 + rand() * 4,
  size: 26 + rand() * 38,
  duration: 9 + rand() * 9,
  delay: -rand() * 18,
  sway: 2.4 + rand() * 2.4,
  opacity: 0.45 + rand() * 0.5,
  tone: i % 3,
}))
const TREE_TONES = [
  ['#00b01a', '#2ccb4e'],
  ['#008f16', '#00b01a'],
  ['#2ccb4e', '#66e283'],
]

const rand2 = seeded(11)
const STARS = Array.from({ length: 24 }, () => ({
  left: rand2() * 100,
  top: rand2() * 100,
  size: 2 + rand2() * 3,
  duration: 1.8 + rand2() * 2.4,
  delay: -rand2() * 4,
}))

function Tree({ tone, ...props }) {
  const [dark, light] = TREE_TONES[tone]
  return (
    <svg viewBox="0 0 40 52" aria-hidden="true" focusable="false" {...props}>
      <rect x="17" y="42" width="6" height="9" rx="1.5" fill="#7a4a1f" />
      <path d="M20 14 6 34h28L20 14Z" fill={dark} />
      <path d="M20 8 8 26h24L20 8Z" fill={light} />
      <path d="M20 4 4 44h32L20 4Z" fill={dark} opacity="0.35" />
      <circle cx="14" cy="30" r="1.8" fill="#ffd56a" />
      <circle cx="25" cy="36" r="1.8" fill="#d7a3ff" />
      <circle cx="21" cy="22" r="1.6" fill="#ff8fb1" />
      <path d="m20 0 1.6 3.3 3.6.5-2.6 2.5.6 3.6L20 8.2l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5L20 0Z" fill="#ffd56a" />
    </svg>
  )
}

function FallingTrees() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {TREES.map((t, i) => (
        // Column is full-height; its translateY(100%) carries the tree past the bottom edge.
        <div
          key={i}
          className="love-tree-column absolute top-0 h-full"
          style={{ left: `${t.left}%`, '--tree-duration': `${t.duration}s`, '--tree-delay': `${t.delay}s` }}
        >
          <div className="absolute bottom-full" style={{ width: t.size, opacity: t.opacity }}>
            <Tree tone={t.tone} className="love-tree h-auto w-full" style={{ '--tree-sway': `${t.sway}s` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function getTimeLeft(now) {
  const target = new Date(now.getFullYear() + 1, 0, 1)
  const diff = Math.max(0, target - now)
  return {
    target,
    isNewYearDay: now.getMonth() === 0 && now.getDate() === 1,
    units: [
      { label: 'Gün', value: Math.floor(diff / 86400000) },
      { label: 'Saat', value: Math.floor(diff / 3600000) % 24 },
      { label: 'Dəqiqə', value: Math.floor(diff / 60000) % 60 },
      { label: 'Saniyə', value: Math.floor(diff / 1000) % 60 },
    ],
  }
}

export default function NewYearCountdown() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const { target, isNewYearDay, units } = getTimeLeft(now)
  const year = isNewYearDay ? now.getFullYear() : target.getFullYear()

  return (
    <section
      aria-labelledby="yeni-il-title"
      className="relative isolate overflow-hidden bg-gradient-to-b from-pine-950 via-pine-900 to-pine-950 px-4 py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="love-twinkle absolute rounded-full bg-pine-100"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              '--twinkle-duration': `${s.duration}s`,
              '--twinkle-delay': `${s.delay}s`,
            }}
          />
        ))}
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[44rem] max-w-[200vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pine-500/20 blur-3xl" />
      </div>
      <FallingTrees />

      <div className="relative">
        <SectionTitle
          id="yeni-il-title"
          tone="pine"
          eyebrow={`Yeni il · ${year}`}
          title={isNewYearDay ? 'Yeni iliniz mübarək!' : 'Yeni ilə qədər'}
          intro={
            isNewYearDay
              ? 'Yeni ili də səninlə qarşıladım — dünyanın ən şanslı insanı mənəm.'
              : 'Növbəti ili də səninlə qarşılamağa sayılı vaxt qalıb.'
          }
        />

        {!isNewYearDay && (
          <div role="timer" aria-label="Yeni ilə qədər qalan vaxt" className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((u) => (
              <div
                key={u.label}
                className="rounded-2xl border border-pine-400/30 bg-white/[0.06] px-4 py-6 text-center shadow-lg shadow-pine-950/40 backdrop-blur-sm"
              >
                <p className="font-serif text-5xl font-semibold tabular-nums text-white sm:text-6xl">
                  {String(u.value).padStart(2, '0')}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-pine-300">{u.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
