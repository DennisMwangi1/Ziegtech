import type { SVGProps } from 'react'

/** Ziegtech lightning mark from the logo */
export function ZiegMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".55" />
      <path d="M11.5 8.5h8.5l-6 7.2 6.2.6-8.7 9.2" fill="none" stroke="#F5A524" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z"
      />
    </svg>
  )
}

/** Single-line diagram used for "Electrical design" (no photo yet) */
export function Blueprint({ caption = 'Single-line diagram · design stage' }: { caption?: string }) {
  return (
    <div className="absolute inset-0 flex animate-fade-in items-center justify-center bg-sky-deep bg-[length:28px_28px] bg-[linear-gradient(rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.09)_1px,transparent_1px)]">
      <svg viewBox="0 0 400 260" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-auto w-[78%] max-w-[420px]">
        <g opacity=".9">
          <rect x="20" y="30" width="90" height="56" rx="3" />
          <path d="M50 30v56M80 30v56M20 58h90" />
        </g>
        <path d="M110 58h50" />
        <rect x="160" y="36" width="70" height="44" rx="4" />
        <path d="M178 66l12-16 10 12 12-16" stroke="#F5A524" />
        <path d="M195 80v40" />
        <rect x="170" y="120" width="50" height="34" rx="3" />
        <path d="M180 130h30M180 138h30M180 146h30" />
        <path d="M230 58h40" />
        <rect x="270" y="30" width="110" height="60" rx="4" />
        <path d="M285 45v30M305 45v30M325 45v30M345 45v30M365 45v30" />
        <path d="M325 90v70M325 160h-60M325 160h50M265 160v34M375 160v34M325 160v34" />
        <circle cx="265" cy="206" r="12" />
        <circle cx="325" cy="206" r="12" />
        <circle cx="375" cy="206" r="12" />
        <path d="M20 236h360" strokeDasharray="4 6" opacity=".6" />
        <path d="M195 154v40M183 194h24M188 200h14M193 206h4" />
      </svg>
      <span className="glass absolute bottom-[18px] left-[18px] rounded-full bg-ink/45 px-3 py-2 text-[13px] text-white">{caption}</span>
    </div>
  )
}
