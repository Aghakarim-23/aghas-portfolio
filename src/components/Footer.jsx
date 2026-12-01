import Container from './Container.jsx'
import SocialLinks from './SocialLinks.jsx'
import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
        <SocialLinks />
      </Container>
    </footer>
  )
}
