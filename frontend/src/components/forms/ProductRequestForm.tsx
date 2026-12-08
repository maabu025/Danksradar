'use client'

import type { FormEvent } from 'react'

import { formEndpoints } from '@/lib/api'

import { Button } from '../ui/Button'
import { Input, Textarea } from '../ui/Field'
import { FormError, FormSuccess } from './FormStatus'
import { PrivacyNote } from './PrivacyNote'
import { captchaFrom, Turnstile } from './Turnstile'
import { formToObject, useFormSubmit } from './useFormSubmit'

/**
 * "Can't find it?" form on the Products & Services page, for items that are not in the catalogue.
 * It is sent as a quote request, with "Not listed:" in front of the product name so sales can spot it.
 */
export function ProductRequestForm() {
  const { status, error, fieldErrors: fe, submit } = useFormSubmit(formEndpoints.quoteRequest)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fields = formToObject(form)
    const wanted = String(fields.product ?? '').trim()
    fields.product = wanted ? `Not listed: ${wanted}` : ''
    if (await submit(captchaFrom(fields))) form.reset()
  }

  if (status === 'sent')
    return <FormSuccess title="Request sent" text="Thanks! Our team will check availability and get back to you within one working day." />

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Input
          label="Product or service you are looking for"
          name="product"
          required
          maxLength={100}
          placeholder="e.g. Teltonika FMC640, temperature sensor, school bus tracking"
          error={fe.product}
        />
      </div>
      <Input label="Full name" name="fullName" required autoComplete="name" error={fe.fullName} />
      <Input label="Company" name="company" autoComplete="organization" error={fe.company} />
      <Input label="Phone" name="phone" type="tel" required autoComplete="tel" error={fe.phone} />
      <Input label="Email" name="email" type="email" required autoComplete="email" error={fe.email} />
      <Input label="Quantity" name="quantity" type="number" min={1} defaultValue={1} required error={fe.quantity} />
      <div className="sm:col-span-2">
        <Textarea label="Details (optional)" name="message" rows={3} placeholder="Model, brand, what you need it for, or a link" error={fe.message} />
      </div>
      <div className="space-y-4 sm:col-span-2">
        <Turnstile />
        <FormError message={error} />
        <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
          {status === 'sending' ? 'Sending…' : 'Send request'}
        </Button>
        <PrivacyNote />
      </div>
    </form>
  )
}
