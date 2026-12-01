import { socialIcons } from './Icons.jsx'
import { site } from '../data/site.js'

export default function SocialLinks({ withLabels = false, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {site.socials.map(({ label, href, icon }) => {
        const Icon = socialIcons[icon]
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={withLabels ? undefined : label}
              className={`inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 ${
                withLabels ? 'px-4 py-2.5 text-sm font-medium' : 'size-10 justify-center'
              }`}
            >
              <Icon className="size-[18px]" />
              {withLabels && <span>{label}</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
