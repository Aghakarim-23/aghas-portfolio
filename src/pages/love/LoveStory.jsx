import { HeartIcon, SectionTitle } from './shared.jsx'
import { story } from '../../data/love.js'

export default function LoveStory() {
  return (
    <section id="hekaye" aria-labelledby="hekaye-title" className="bg-white px-4 py-24 sm:py-32">
      <SectionTitle
        id="hekaye-title"
        eyebrow="Hekayəmiz"
        title="Bir baxışdan “biz”ə qədər"
        intro="Hər sevginin öz hekayəsi var. Bu da bizimkidir."
      />

      <ol className="relative mx-auto max-w-3xl">
        <span aria-hidden="true" className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-lilac-200 via-lilac-300 to-lilac-200 sm:left-1/2" />
        {story.map((item, i) => {
          const right = i % 2 === 1
          return (
            <li key={item.label} className="relative mb-12 pl-16 last:mb-0 sm:grid sm:grid-cols-2 sm:gap-12 sm:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-5 top-1 grid size-10 -translate-x-1/2 place-items-center rounded-full border-4 border-white bg-lilac-300 text-white shadow-md shadow-lilac-200 sm:left-1/2"
              >
                <HeartIcon className="size-4" />
              </span>
              <div className={right ? 'sm:col-start-2' : 'sm:text-right'}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lilac-600">{item.label}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-lilac-950 sm:text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-lilac-900/75">{item.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
