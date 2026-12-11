import { useRef, useState } from 'react'
import { HeartIcon, SectionTitle } from './shared.jsx'
import { letter } from '../../data/love.js'

export default function LoveLetter() {
  const [open, setOpen] = useState(false)
  const letterRef = useRef(null)

  const openLetter = () => {
    setOpen(true)
    // Move focus to the letter so keyboard / screen-reader users land on it.
    requestAnimationFrame(() => letterRef.current?.focus())
  }

  return (
    <section aria-labelledby="mektub-title" className="bg-gradient-to-b from-white via-lilac-50 to-lilac-100/60 px-4 py-24 sm:py-32">
      <SectionTitle
        id="mektub-title"
        eyebrow="Sevgi məktubu"
        title="Sənə yazdığım məktub"
        intro={open ? undefined : 'Zərfi aç — içində sənə demək istədiyim hər şey var.'}
      />

      <div className="mx-auto max-w-2xl">
        {!open ? (
          <button
            type="button"
            onClick={openLetter}
            className="group relative mx-auto block aspect-[3/2] w-full max-w-md cursor-pointer rounded-2xl bg-lilac-200 shadow-xl shadow-lilac-300/40 transition-transform duration-300 hover:-translate-y-1"
            aria-label="Məktubu aç"
          >
            {/* envelope pockets */}
            <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-lilac-300 [clip-path:polygon(0_100%,50%_48%,100%_100%)]" />
            <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-lilac-200 [clip-path:polygon(0_0,50%_52%,0_100%)]" />
            <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-lilac-200 [clip-path:polygon(100%_0,50%_52%,100%_100%)]" />
            {/* flap */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[58%] origin-top rounded-t-2xl bg-lilac-400 transition-transform duration-500 [clip-path:polygon(0_0,100%_0,50%_100%)] group-hover:[transform:perspective(600px)_rotateX(18deg)]"
            />
            {/* wax seal */}
            <span aria-hidden="true" className="absolute left-1/2 top-[52%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lilac-700 shadow-lg ring-4 ring-lilac-600/40">
              <HeartIcon className="love-beat size-7 text-lilac-100" />
            </span>
            <span className="absolute inset-x-0 bottom-4 text-sm font-semibold text-lilac-900">Aç, sevgilim</span>
          </button>
        ) : (
          <article
            ref={letterRef}
            tabIndex={-1}
            aria-label="Sevgi məktubu"
            className="love-letter-in relative rounded-2xl bg-white px-6 py-10 shadow-2xl shadow-lilac-300/40 ring-1 ring-lilac-200 outline-none sm:px-12 sm:py-14"
          >
            <HeartIcon aria-hidden="true" className="absolute right-6 top-6 size-6 text-lilac-300" />
            <div className="love-paper font-serif text-lg leading-8 text-lilac-950/85">
              <p className="font-script text-3xl leading-8 text-lilac-800">{letter.greeting}</p>
              {letter.paragraphs.map((p, i) => (
                <p key={i} className="mt-8">
                  {p}
                </p>
              ))}
              <p className="mt-8 text-right italic">{letter.closing}</p>
              <p className="text-right font-script text-4xl leading-[4rem] text-lilac-700">{letter.signature}</p>
            </div>
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full px-4 py-2 text-sm font-medium text-lilac-700 transition-colors hover:bg-lilac-50 hover:text-lilac-900"
              >
                Məktubu qatla
              </button>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}
