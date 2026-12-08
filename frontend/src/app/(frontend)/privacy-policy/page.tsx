import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { PageHero } from '@/components/ui/PageHero'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Danksradar collects, uses and protects the personal data you share through this website.',
}

// DRAFT for management review. Before launch, confirm:
//  - the Data Protection Commission registration number (Act 843, section 27)
//  - how long enquiries are kept (RETENTION below)
//  - the hosting provider's name and country, once chosen
//  - add analytics / cookie wording if Google Analytics is added later
const LAST_UPDATED = '23 November 2026'
const DPC_REGISTRATION = 'TODO: registration number' // shown only when filled in
const RETENTION = 'up to two years after our last contact with you' // TODO: confirm with management

const H2 = ({ children }: { children: ReactNode }) => <h2 className="pt-6 text-xl font-bold text-deep md:text-2xl">{children}</h2>
const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc space-y-1.5 pl-5">
    {items.map((it, i) => (
      <li key={i}>{it}</li>
    ))}
  </ul>
)
const Mail = () => (
  <a href={`mailto:${site.email}`} className="text-purple underline">
    {site.email}
  </a>
)

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy policy" text={`Last updated: ${LAST_UPDATED}`} />
      <section className="section">
        <div className="container-page max-w-3xl space-y-4 leading-relaxed text-deep/80">
          <p>
            This policy explains what personal data {site.legalName} (&ldquo;Danksradar&rdquo;, &ldquo;we&rdquo;)
            collects through this website, why we collect it, who we share it with and the rights you have under
            Ghana&apos;s Data Protection Act, 2012 (Act 843).
          </p>

          <H2>1. Who we are</H2>
          <p>
            {site.legalName} is a subsidiary of {site.parentCompany.name}, registered in Ghana (Reg. No. {site.regNo}),
            with its head office at {site.address}. We are the data controller for the personal data described here.
            {!DPC_REGISTRATION.startsWith('TODO') && <> Our Data Protection Commission registration number is {DPC_REGISTRATION}.</>}
          </p>
          <p>
            Contact us about privacy at <Mail /> or {site.phone}.
          </p>

          <H2>2. What we collect</H2>
          <p>We only collect what you choose to give us in our forms, plus a small amount of technical data:</p>
          <List
            items={[
              <>
                <strong>Contact form:</strong> your name, company (optional), phone number, email address, subject and
                message.
              </>,
              <>
                <strong>Demo request:</strong> the same contact details, plus the number of vehicles, your industry, the
                services you are interested in, a preferred date and any message.
              </>,
              <>
                <strong>Quote request:</strong> your contact details, the product, the quantity and any message.
              </>,
              <>
                <strong>Technical data:</strong> your IP address, used briefly to stop spam and limit repeated
                submissions, and the result of a spam check (see section 4).
              </>,
            ]}
          />
          <p>Please don&apos;t include sensitive information, such as health or financial details, in your messages.</p>

          <H2>3. Why we use it</H2>
          <p>We use your details only to:</p>
          <List
            items={[
              'reply to your message and answer your questions;',
              'arrange demonstrations, prepare quotes and follow up on your enquiry;',
              'send you an email confirming we received your request;',
              'protect the website and our forms from spam and abuse.',
            ]}
          />
          <p>
            By sending a form, you agree to us using your details for these purposes. We will not use them for
            unrelated marketing without asking you first, and <strong>we never sell your personal data</strong>.
          </p>

          <H2>4. Who we share it with</H2>
          <p>
            Your details are seen only by the Danksradar team who handle enquiries. We use a few trusted service
            providers to run the website, who process data on our behalf and only for these purposes:
          </p>
          <List
            items={[
              'our website and database hosting provider;',
              <>
                <strong>Resend</strong>, which delivers our form notification and confirmation emails (its servers for
                our account are in Ireland, in the European Union);
              </>,
              <>
                <strong>Cloudflare Turnstile</strong>, which checks that forms are sent by a person rather than a bot;
              </>,
              <>
                <strong>WhatsApp</strong> (Meta), only if you choose to message us through the WhatsApp button.
              </>,
            ]}
          />
          <p>
            Some of these providers store data outside Ghana. We only use providers that protect personal data to a
            standard consistent with Act 843. We may also disclose information where the law requires it.
          </p>

          <H2>5. How long we keep it</H2>
          <p>
            We keep enquiries {RETENTION}, unless you become a customer, in which case we keep the records needed to
            provide our services and meet our legal obligations. After that, we delete them.
          </p>

          <H2>6. How we protect it</H2>
          <p>
            Your data is stored in a password-protected system that only authorised staff can access, and it is sent
            over encrypted connections (HTTPS). We take reasonable technical and organisational steps to prevent loss,
            misuse or unauthorised access.
          </p>

          <H2>7. Cookies</H2>
          <p>
            This website does not use advertising or tracking cookies. The spam check (Cloudflare Turnstile) may use
            strictly necessary technical data to work. If we add analytics in future, we will update this policy and ask
            for your consent where required.
          </p>

          <H2>8. Your rights</H2>
          <p>Under the Data Protection Act, 2012 (Act 843), you have the right to:</p>
          <List
            items={[
              'ask whether we hold personal data about you and get a copy of it;',
              'ask us to correct data that is wrong or incomplete;',
              'ask us to delete your data;',
              'object to us using your data, for example for marketing.',
            ]}
          />
          <p>
            To use any of these rights, email <Mail />. We may ask you to confirm your identity before we act on your
            request.
          </p>
          <p>
            If you are not satisfied with how we handle your data, you can complain to the Data Protection Commission of
            Ghana at{' '}
            <a href="https://dataprotection.org.gh" target="_blank" rel="noreferrer" className="text-purple underline">
              dataprotection.org.gh
            </a>
            .
          </p>

          <H2>9. Changes to this policy</H2>
          <p>
            We may update this policy from time to time. The date at the top shows when it last changed.
          </p>
        </div>
      </section>
    </>
  )
}
