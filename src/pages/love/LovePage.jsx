import { useLayoutEffect } from 'react'
import LoveHero from './LoveHero.jsx'
import LoveStory from './LoveStory.jsx'
import LoveLetter from './LoveLetter.jsx'
import LoveGallery from './LoveGallery.jsx'
import NewYearCountdown from './NewYearCountdown.jsx'
import YearEndWishes from './YearEndWishes.jsx'
import { HeartIcon } from './shared.jsx'
import { couple } from '../../data/love.js'
import './love.css'

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap'

// Standalone page: intentionally rendered without the portfolio Header/Footer.
export default function LovePage() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-svh bg-white text-lilac-950 selection:bg-lilac-200 selection:text-lilac-950 [&_:focus-visible]:outline-lilac-600">
      <title>{`${couple.him} & ${couple.her}`}</title>
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />

      <main>
        <LoveHero />
        <LoveStory />
        <LoveLetter />
        <LoveGallery />
        <NewYearCountdown />
        <YearEndWishes />
      </main>

      <footer className="bg-lilac-100 px-4 pb-10 text-center text-sm text-lilac-800/80">
        <p className="inline-flex items-center gap-1.5">
          {couple.him} <HeartIcon className="size-3.5 text-lilac-500" /> {couple.her}
        </p>
      </footer>
    </div>
  )
}
