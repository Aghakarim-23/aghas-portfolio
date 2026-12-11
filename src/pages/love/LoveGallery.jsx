import { useState } from 'react'
import { HeartIcon, SectionTitle } from './shared.jsx'
import { photos } from '../../data/love.js'

const TILTS = ['sm:-rotate-2', 'sm:rotate-2', 'sm:rotate-1', 'sm:-rotate-1']

function Photo({ src, alt, caption, index }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure
      className={`rounded-2xl bg-white p-3 pb-4 shadow-lg shadow-lilac-200/60 ring-1 ring-lilac-100 transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03] ${TILTS[index % TILTS.length]}`}
    >
      <div className="aspect-[3/4] overflow-hidden rounded-xl bg-lilac-100">
        {failed ? (
          <div className="grid h-full place-items-center bg-gradient-to-br from-lilac-100 via-lilac-200 to-lilac-300 text-lilac-700">
            <div className="text-center">
              <HeartIcon className="mx-auto size-10 opacity-80" />
              <p className="mt-2 text-sm font-medium">Şəkil {index + 1}</p>
            </div>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        )}
      </div>
      <figcaption className="mt-3 text-center font-script text-2xl text-lilac-800">{caption}</figcaption>
    </figure>
  )
}

export default function LoveGallery() {
  return (
    <section aria-labelledby="sekiller-title" className="bg-lilac-100/60 px-4 py-24 sm:py-32">
      <SectionTitle
        id="sekiller-title"
        eyebrow="Xatirələrimiz"
        title="Ən gözəl anlarımız"
        intro="Hər şəkil bir xatirə, hər xatirə bir gülüş."
      />
      <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {photos.map((p, i) => (
          <li key={p.src}>
            <Photo {...p} index={i} />
          </li>
        ))}
      </ul>
    </section>
  )
}
