import { Link } from 'react-router'
import { ArrowRightIcon, ExternalIcon, GitHubIcon } from './Icons.jsx'

export default function ProjectCard({ title, description, tags, demo, source, to }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-100/60">
      <div
        aria-hidden="true"
        className="mb-5 h-1 w-10 rounded-full bg-sky-200 transition-[width,background-color] duration-200 group-hover:w-14 group-hover:bg-sky-400"
      />
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Texnologiyalar">
        {tags.map((tag) => (
          <li key={tag} className="rounded-md bg-sky-50 px-2 py-1 text-xs font-medium text-sky-800">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-4 pt-6 text-sm font-medium">
        {to && (
          <Link
            to={to}
            className="inline-flex items-center gap-1.5 rounded text-sky-700 transition-colors hover:text-sky-900"
            aria-label={`${title} — səhifəyə bax`}
          >
            Səhifəyə bax
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        )}
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded text-sky-700 transition-colors hover:text-sky-900"
            aria-label={`${title} — canlı demo`}
          >
            <ExternalIcon className="size-4" />
            Demo
          </a>
        )}
        {source && (
          <a
            href={source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded text-slate-600 transition-colors hover:text-slate-900"
            aria-label={`${title} — GitHub mənbə kodu`}
          >
            <GitHubIcon className="size-4" />
            Kod
          </a>
        )}
      </div>
    </article>
  )
}
