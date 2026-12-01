export default function SectionHeading({ id, eyebrow, title, intro }) {
  return (
    <header className="mb-10 max-w-xl sm:mb-12">
      <p className="text-sm font-medium tracking-wide text-sky-700">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-slate-600">{intro}</p>}
    </header>
  )
}
