import { site } from '@/data/site'

import { ButtonLink } from '../ui/Button'

/** "Ready to put your fleet on the radar?" with phone, email and demo button */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-deep">
      <div aria-hidden className="absolute -top-20 right-1/4 h-64 w-64 rounded-full bg-purple/40 blur-3xl" />
      <div className="container-page relative flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center">
        <div className="text-white">
          <h2 className="text-2xl font-bold md:text-4xl">Ready to put your fleet <span className="text-grad">on the radar?</span></h2>
          <p className="mt-2 text-lav">Talk to our team in Ghana, ready to attend to you any day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`tel:${site.phone.replace(/\s/g, '')}`} variant="light">
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg> {site.phone}
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} variant="light">
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg> {site.email}
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email2}`} variant="light">
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg> {site.email2}
          </ButtonLink>
          <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
        </div>
      </div>
    </section>
  )
}
