'use client'

import { useEffect, useRef } from 'react'

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
const scriptSrc = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  remove: (id: string) => void
  reset: (id?: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

/** Loads Cloudflare's script once for the whole site */
function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  let s = document.querySelector<HTMLScriptElement>(`script[src="${scriptSrc}"]`)
  if (!s) {
    s = document.createElement('script')
    s.src = scriptSrc
    s.async = true
    document.head.appendChild(s)
  }
  return new Promise((resolve) => {
    const check = () => (window.turnstile ? resolve() : setTimeout(check, 100))
    check()
  })
}

/**
 * Cloudflare Turnstile spam check. Adds a hidden "cf-turnstile-response" field to the form. Hidden if no key is set.
 * The widget is drawn by code (explicit rendering), so it also appears when you open a form page
 * by clicking a link inside the site, not only after a full page reload.
 */
export function Turnstile() {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!siteKey) return
    let id: string | undefined
    let cancelled = false
    loadScript().then(() => {
      if (cancelled || !box.current || !window.turnstile) return
      id = window.turnstile.render(box.current, { sitekey: siteKey, theme: 'light' })
    })
    return () => {
      cancelled = true
      if (id && window.turnstile) window.turnstile.remove(id)
    }
  }, [])

  if (!siteKey) return null
  return <div ref={box} className="min-h-[65px]" />
}

export const captchaFrom = (data: Record<string, unknown>) => {
  const token = data['cf-turnstile-response'] as string | undefined
  delete data['cf-turnstile-response']
  return { ...data, captchaToken: token }
}
