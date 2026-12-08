// Simple line icons for the Solutions page (24x24, drawn with the current text colour)
const paths: Record<string, string> = {
  car: 'M5 17h14M6 17l1.5-5h9L18 17M5 17v2M19 17v2M8 14.5h.01M16 14.5h.01M7.5 12 9 8h6l1.5 4',
  fuel: 'M4 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14M3 20h12M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3M7 8h4',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z',
  gauge: 'M12 14l4-4M4 18a9 9 0 1 1 16 0M12 5v2M5.6 8.6l1.4 1.4M18.4 8.6 17 10',
  scale: 'M12 4v16M8 20h8M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0L5 8M19 8l-2.5 6a3 3 0 0 0 5 0L19 8',
  wrench: 'M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5Z',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4V8ZM4 8l8 4 8-4M12 12v8',
  eyeOff: 'M3 3l18 18M10.6 6.1A9 9 0 0 1 21 12a14 14 0 0 1-2.4 3.1M6.6 6.6A14 14 0 0 0 3 12s3 6 9 6a8.6 8.6 0 0 0 4.4-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3ZM8.5 12l2.5 2.5 4.5-5',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11ZM9.5 14.5a2.5 2.5 0 0 0 2.5 2.5',
  pin: 'M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12ZM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  steering: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10.5l6.5 1.5M20.5 10.5 14 12M12 14v7',
  video: 'M4 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM16 10.5l5-3v9l-5-3',
  heart: 'M3 12h4l2-4 3 8 2-4h7',
  radar: 'M12 12l6-6M12 21a9 9 0 1 1 9-9M12 17a5 5 0 1 1 5-5M12 12h.01',
  chart: 'M4 20h16M7 16v-5M12 16V7M17 16v-8',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4ZM20 14h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19a3 3 0 0 1-3 2h-2',
  tools: 'M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5Z',
  cap: 'M2 9l10-5 10 5-10 5L2 9ZM6 11v5c0 1 2.7 3 6 3s6-2 6-3v-5M22 9v6',
  chat: 'M4 5h16v11H9l-5 4V5ZM8 9.5h8M8 12.5h5',
  badge: 'M12 3l2.4 2 3.1-.3.6 3 2.6 1.8-1.3 2.8 1.3 2.8-2.6 1.8-.6 3-3.1-.3L12 21l-2.4-2-3.1.3-.6-3-2.6-1.8 1.3-2.8L3.3 9l2.6-1.8.6-3 3.1.3L12 3ZM9 12l2 2 4-4',
  sim: 'M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM9 12h6v6H9v-6ZM12 12v6M9 15h6',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2',
  cards: 'M3 7h14v10H3V7ZM7 4h14v10M3 11h14',
}

export type IconName = keyof typeof paths

export function Icon({ name, className = 'h-6 w-6' }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={paths[name] ?? paths.radar} />
    </svg>
  )
}
