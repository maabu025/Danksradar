import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { ContactForm } from '@/components/forms/ContactForm'
import { LinkedInIcon, WhatsAppIcon } from '@/components/ui/BrandIcons'
import { steps } from '@/data/company'
import { site as starter } from '@/data/site'
import { getSiteSettings } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Call, email or message Danksradar. Our team in Obuasi, Ghana is ready to attend to you any day.',
}

export const revalidate = 60

// small line icons (stroke uses the text colour)
const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
)
const icons = {
  whatsapp: <WhatsAppIcon className="h-6 w-6" />,
  linkedin: <LinkedInIcon className="h-5 w-5" />,
  phone: icon(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />),
  mail: icon(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>),
  pin: icon(<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>),
}

export default async function ContactPage() {
  const site = await getSiteSettings()
  const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`
  const whatsapp = `https://wa.me/${site.whatsapp}`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(starter.mapQuery)}`

  const quick = [
    { label: 'Call us', value: site.phone, href: tel(site.phone), icon: icons.phone, tile: 'bg-purple' },
    { label: 'WhatsApp', value: 'Chat with us', href: whatsapp, icon: icons.whatsapp, external: true, tile: 'bg-[#25D366]' },
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: icons.mail, tile: 'bg-purple' },
    { label: 'LinkedIn', value: 'Follow us', href: starter.linkedin, icon: icons.linkedin, external: true, tile: 'bg-[#0A66C2]' },
  ]

  const details = [
    { label: 'Phone', lines: [{ text: site.phone, href: tel(site.phone) }, { text: starter.phone2, href: tel(starter.phone2) }], icon: icons.phone, tile: 'bg-lav text-purple' },
    { label: 'Email', lines: [{ text: site.email, href: `mailto:${site.email}` }], icon: icons.mail, tile: 'bg-lav text-purple' },
    { label: 'WhatsApp', lines: [{ text: 'Chat with our team', href: whatsapp }], icon: icons.whatsapp, tile: 'bg-[#25D366] text-white' },
    { label: 'LinkedIn', lines: [{ text: 'Follow Danksradar', href: starter.linkedin }], icon: icons.linkedin, tile: 'bg-[#0A66C2] text-white' },
  ]

  return (
    <>
      {/* Hero with quick ways to reach us */}
      <section className="relative overflow-hidden bg-deep text-white">
        <div aria-hidden className="absolute -top-24 right-[10%] h-80 w-80 animate-[float-glow_10s_ease-in-out_infinite] rounded-full bg-purple/50 blur-3xl" />
        <div aria-hidden className="absolute bottom-0 left-[5%] h-64 w-64 animate-[float-glow_13s_ease-in-out_infinite_reverse] rounded-full bg-electric/30 blur-3xl" />
        <div className="container-page relative py-14 md:py-20">
          <p className="text-xs font-semibold tracking-[0.2em] text-electric uppercase">Contact us</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-bold md:text-6xl">Let&apos;s put your fleet <span className="text-grad">on the radar.</span></h1>
          <p className="mt-4 max-w-2xl text-lg text-lav">Talk to our team in Ghana, ready to attend to you any day.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quick.map((q) => (
              <a
                key={q.label}
                href={q.href}
                {...(q.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-deep hover:shadow-2xl hover:shadow-purple/40"
              >
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white transition group-hover:scale-110 ${q.tile}`}>{q.icon}</span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-[0.15em] text-lav uppercase group-hover:text-purple">{q.label}</span>
                  <span className="block truncate font-semibold">{q.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + details */}
      <section className="section bg-lav/50">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
          <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-xl shadow-deep/5 ring-1 ring-lav md:p-10">
            <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-electric via-purple to-electric" />
            <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Send us a message</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">How can we help?</h2>
            <p className="mt-2 mb-8 text-deep/70">
              Tell us about your vehicles or assets and what you&apos;d like to achieve. We&apos;ll get back to you shortly.
            </p>
            <ContactForm />
          </div>

          <div className="space-y-4">
            {details.map((d) => (
              <div key={d.label} className="tile-fun flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-lav">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${d.tile}`}>{d.icon}</span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">{d.label}</p>
                  {d.lines.map((l) => (
                    <a
                      key={l.text}
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="mt-0.5 block truncate font-semibold hover:text-purple"
                    >
                      {l.text}
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {/* Office with map */}
            <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-lav">
              <iframe
                title="Danksradar head office on Google Maps"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(starter.mapQuery)}&z=14&output=embed`}
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-start gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lav text-purple">{icons.pin}</span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Head office</p>
                  <p className="mt-0.5 font-semibold">{site.address}</p>
                  <a href={directions} target="_blank" rel="noreferrer" className="link-slide mt-2 text-sm font-semibold text-purple">
                    Get directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="section">
        <div className="container-page">
          <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">What happens next</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">From your message to a <span className="text-grad-light">working solution</span></h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { title: 'We get in touch', text: 'Our team reviews your message and contacts you to understand your fleet, risks and goals.' },
              { title: steps[1].title, text: `${steps[1].text} A pilot is possible on selected vehicles, where available.` },
              { title: steps[3].title, text: `${steps[3].text} Then we train your managers and drivers, and stay with you for support.` },
            ].map((s, i) => (
              <li key={s.title} className="card-fun relative rounded-2xl border border-[#d5dde8] bg-lav p-6">
                <span className="text-5xl font-bold text-orange/40">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-deep/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
