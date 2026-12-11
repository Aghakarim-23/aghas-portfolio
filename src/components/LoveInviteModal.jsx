import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { CloseIcon, ArrowRightIcon } from './Icons.jsx'
import { couple } from '../data/love.js'

const STORAGE_KEY = 'love-invite-dismissed'
const DELAY_MS = 1000

function HeartIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" {...props}>
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3.1 1.7-2 3.2-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21Z" />
    </svg>
  )
}

function wasDismissed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function rememberDismissed() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* storage unavailable — modal may show again, which is fine */
  }
}

// Shown once per browser session on the home page, 1s after it loads.
export default function LoveInviteModal() {
  const dialogRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    if (wasDismissed()) return
    const id = setTimeout(() => {
      const dialog = dialogRef.current
      if (dialog && !dialog.open) {
        dialog.showModal()
        ctaRef.current?.focus() // start on the main action, not the close button
      }
    }, DELAY_MS)
    return () => clearTimeout(id)
  }, [])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="love-invite-title"
      aria-describedby="love-invite-text"
      onClose={rememberDismissed}
      // Click on the backdrop (outside the panel) closes the modal.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-visible rounded-3xl bg-transparent p-0 text-slate-900 backdrop:bg-lilac-950/40 backdrop:backdrop-blur-sm open:animate-modal-in [&_:focus-visible]:outline-lilac-600"
    >
      <div className="relative overflow-hidden rounded-3xl bg-white px-6 pb-7 pt-10 text-center shadow-2xl shadow-lilac-900/20 ring-1 ring-lilac-200 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-lilac-300/50 blur-3xl"
        />

        <button
          type="button"
          onClick={close}
          aria-label="Bağla"
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full text-slate-500 transition-colors hover:bg-lilac-50 hover:text-lilac-900"
        >
          <CloseIcon className="size-5" />
        </button>

        <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-gradient-to-br from-lilac-300 to-lilac-500 text-white shadow-lg shadow-lilac-300/60">
          <HeartIcon className="size-8 animate-pulse" />
        </span>

        <p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-lilac-600">Xüsusi səhifə</p>
        <h2 id="love-invite-title" className="relative mt-2 text-2xl font-semibold tracking-tight text-lilac-950">
          {couple.him} &amp; {couple.her}
        </h2>
        <p id="love-invite-text" className="relative mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Sevgi hekayəmizə, məktubumuza, xatirə şəkillərimizə və Yeni il geri sayımımıza baxmaq istəyirsən?
        </p>

        <div className="relative mt-7 flex flex-col gap-2 sm:flex-row-reverse sm:justify-center">
          <Link
            ref={ctaRef}
            to="/aghakarim-aynur"
            onClick={rememberDismissed}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-lilac-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-lilac-400/40 transition-colors hover:bg-lilac-700"
          >
            Səhifəyə keç
            <ArrowRightIcon className="size-4" />
          </Link>
          <button
            type="button"
            onClick={close}
            className="rounded-xl px-5 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            Sonra
          </button>
        </div>
      </div>
    </dialog>
  )
}
