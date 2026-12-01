import { useState } from 'react'
import { site } from '../data/site.js'

const field =
  'block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-400 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100 sm:text-sm'

/**
 * No backend: on submit it opens the visitor's mail app with the message pre-filled.
 * Swap handleSubmit for Formspree / EmailJS / your own API when ready.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = `Portfolio: ${data.get('name')}`
    const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            Ad
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required className={field} placeholder="Adınız" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            E-poçt
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={field} placeholder="siz@mail.com" />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
          Mesaj
        </label>
        <textarea id="message" name="message" rows={4} required className={`${field} resize-y`} placeholder="Qısa yazın…" />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-900/10 transition-colors hover:bg-sky-800 sm:w-auto"
      >
        Göndər
      </button>
      <p role="status" aria-live="polite" className="text-sm text-slate-600">
        {sent && 'Poçt tətbiqiniz açıldı — mesajı oradan göndərin.'}
      </p>
    </form>
  )
}
