export function ShieldLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {/* Escudo mitad verde / mitad negro, como en los flyers de la marca */}
      <path d="M32 3 57 11.5v19c0 15.2-10.6 25.9-25 31.2C17.6 56.4 7 45.7 7 30.5v-19L32 3Z" fill="#0f1210" />
      <path d="M32 6 54 13.4v17c0 13.5-9.4 23.1-22 28C19.4 53.5 10 43.9 10 30.4v-17L32 6Z" fill="#43a047" />
      <path d="M32 6 54 13.4v17c0 13.5-9.4 23.1-22 28V6Z" fill="#161d18" />
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M29.5 20c-3-4-7.5-5.5-11.5-4.5M34.5 20c3-4 7.5-5.5 11.5-4.5" />
        <path d="M25.5 30 17 26m8.5 10.5H17m8.5 6.5-8 4.5M38.5 30l8.5-4m-8.5 10.5H47m-8.5 6.5 8 4.5" />
      </g>
      <ellipse cx="32" cy="37" rx="6.6" ry="10.5" fill="#fff" />
      <circle cx="32" cy="23.5" r="4.4" fill="#fff" />
    </svg>
  )
}

export function CockroachIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none">
        <path d="M10.9 5.2C9.8 3.4 7.8 2.5 5.9 2.9M13.1 5.2c1.1-1.8 3.1-2.7 5-2.3" />
        <path d="M8.6 11 3.5 8.5M8.3 14.5H3M8.6 17.6l-4.6 2.8M15.4 11l5.1-2.5M15.7 14.5H21M15.4 17.6l4.6 2.8" />
      </g>
      <circle cx="12" cy="6.8" r="2.5" fill="currentColor" />
      <ellipse cx="12" cy="15" rx="4.1" ry="6.2" fill="currentColor" />
    </svg>
  )
}

export function RatIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5.5 16.5c-2.3.6-3 2.6-1.8 4.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="13.5" cy="8.6" r="3" fill="currentColor" />
      <ellipse cx="11" cy="15" rx="6.8" ry="4.9" fill="currentColor" />
      <path d="M16.2 12.4 21.8 15l-5.4 2.8Z" fill="currentColor" />
    </svg>
  )
}

export function TermiteIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M10.9 3.8 8.2 1.6M13.1 3.8l2.7-2.2" />
        <path d="M9 9.5 4.5 7.8M8.7 13H4M9.3 16.8l-4.2 2.4M15 9.5l4.5-1.7M15.3 13H20M14.7 16.8l4.2 2.4" />
      </g>
      <circle cx="12" cy="5.4" r="2.2" fill="currentColor" />
      <circle cx="12" cy="10" r="2.7" fill="currentColor" />
      <ellipse cx="12" cy="16.6" rx="3.4" ry="5" fill="currentColor" />
    </svg>
  )
}

export function BuildingIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 21V10l6-6 6 6v11h-4.5v-5h-3v5H3Z" />
      <path d="M16.5 21v-8.2l1.5-1.5V8h1.6v1.6L21 11v10h-4.5Z" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.5.2-.7l.4-.5c.1-.2.2-.3.3-.5v-.5c0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.2.2 1.9 2.9 4.5 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.2Z" />
    </svg>
  )
}

export function PhoneIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
    </svg>
  )
}

export function PinIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  )
}

export function ClockIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.2 13.2-4.7-2.8V7h1.6v4.5l4 2.4-.9 1.3Z" />
    </svg>
  )
}
