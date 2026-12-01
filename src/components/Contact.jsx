import Container from './Container.jsx'
import SectionHeading from './SectionHeading.jsx'
import ContactForm from './ContactForm.jsx'
import SocialLinks from './SocialLinks.jsx'
import { MailIcon } from './Icons.jsx'
import { site } from '../data/site.js'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-80 w-[36rem] max-w-full rounded-full bg-sky-100/70 blur-3xl"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              id="contact-title"
              eyebrow="Contact"
              title="Mənimlə əlaqə saxlayın"
              intro="Layihə, əməkdaşlıq və ya sadəcə salam — yazın, tez cavab verirəm."
            />

            <a
              href={`mailto:${site.email}`}
              className="group inline-flex max-w-full items-center gap-3 rounded-xl text-slate-900"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-800 transition-colors group-hover:bg-sky-200">
                <MailIcon className="size-5" />
              </span>
              <span className="truncate text-base font-medium underline decoration-sky-300 decoration-2 underline-offset-4 transition-colors group-hover:decoration-sky-600 sm:text-lg">
                {site.email}
              </span>
            </a>

            <div className="mt-10">
              <p className="mb-3 text-sm font-medium text-slate-500">Sosial şəbəkələr</p>
              <SocialLinks withLabels />
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  )
}
