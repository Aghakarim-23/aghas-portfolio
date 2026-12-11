import { HeartIcon, SectionTitle } from './shared.jsx'
import { couple, wishes } from '../../data/love.js'

export default function YearEndWishes() {
  const year = new Date().getFullYear()

  return (
    <section aria-labelledby="sozler-title" className="relative isolate overflow-hidden bg-gradient-to-b from-lilac-50 to-lilac-100 px-4 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-[30rem] w-[48rem] max-w-[200vw] -translate-x-1/2 rounded-full bg-lilac-300/40 blur-3xl"
      />
      <SectionTitle
        id="sozler-title"
        eyebrow={`${year} · İlin son sözləri`}
        title="İlin sonunda sənə deyəcəklərim"
        intro={`${couple.her}, bu ili yola salarkən ürəyimdən keçənlər.`}
      />

      <ul className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {wishes.map((w, i) => (
          <li
            key={i}
            className="group rounded-2xl border border-lilac-200 bg-white/80 p-6 shadow-sm shadow-lilac-200/50 backdrop-blur transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-lilac-300/40"
          >
            <HeartIcon className="size-5 text-lilac-300 transition-colors duration-200 group-hover:text-lilac-500" />
            <p className="mt-4 font-serif text-lg leading-relaxed text-lilac-950/85">{w}</p>
          </li>
        ))}
      </ul>

      <div className="mt-20 text-center">
        <p className="font-script text-5xl text-lilac-800 sm:text-7xl">Səni sevirəm</p>
        <p className="mt-4 text-base text-lilac-900/70">Yeni ilin mübarək, sevgilim. Hər ilimiz birlikdə olsun.</p>
      </div>
    </section>
  )
}
