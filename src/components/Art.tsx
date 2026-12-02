export function Bloom({ className }: { className?: string }) {
  const petals = [0, 55, 110, 165, 220, 275]
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden>
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="18"
          rx="9"
          ry="16"
          fill={angle % 110 === 0 ? '#e7a8b8' : '#f3c1c8'}
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="7" fill="#f0d7a2" />
    </svg>
  )
}

export function MemoryArt({ variant }: { variant: 1 | 2 | 3 | 4 | 5 | 6 }) {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="300" height="360" fill="#241433" />
        <circle cx="210" cy="84" r="36" fill="#f6e7c4" opacity="0.9" />
        <circle cx="222" cy="78" r="30" fill="#241433" />
        <rect x="78" y="70" width="144" height="190" rx="6" fill="#1a1024" stroke="#e6c98a" strokeWidth="3" />
        <path d="M78 78c28 40 28 120 0 176" fill="#c98ea8" opacity="0.55" />
        <path d="M222 78c-28 40-28 120 0 176" fill="#e7a8b8" opacity="0.4" />
        <rect x="146" y="70" width="6" height="190" fill="#e6c98a" opacity="0.7" />
      </svg>
    )
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="300" height="360" fill="#e7b7b4" />
        <ellipse cx="150" cy="250" rx="110" ry="28" fill="#c98986" />
        <path d="M92 168c18-48 40-48 52 0v62H92z" fill="#fffaf6" stroke="#a85b68" strokeWidth="3" />
        <path d="M156 168c18-48 40-48 52 0v62h-52z" fill="#fffaf6" stroke="#7d6294" strokeWidth="3" />
        <path d="M104 150c8-24 8-24 4-40" fill="none" stroke="#fbf6ef" strokeWidth="2" />
        <path d="M176 146c10-22 6-22 2-42" fill="none" stroke="#fbf6ef" strokeWidth="2" />
        <circle cx="118" cy="214" r="16" fill="#e39aab" />
        <circle cx="184" cy="214" r="16" fill="#d4c2ea" />
      </svg>
    )
  }
  if (variant === 3) {
    return (
      <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="300" height="360" fill="#1c1230" />
        <circle cx="48" cy="56" r="2" fill="#fff6ea" />
        <circle cx="90" cy="100" r="1.5" fill="#fff6ea" />
        <circle cx="240" cy="70" r="2" fill="#f3c1c8" />
        <circle cx="200" cy="130" r="1.4" fill="#fff6ea" />
        <circle cx="70" cy="160" r="1.6" fill="#e6c98a" />
        <path d="M70 230l90-46 18 22-48 10z" fill="#fbf6ef" />
        <path d="M160 184l46 28-28 4z" fill="#f3c1c8" />
        <path d="M118 230c30 16 70 10 108-8" fill="none" stroke="#e6c98a" strokeWidth="1.4" opacity="0.7" />
      </svg>
    )
  }
  if (variant === 4) {
    return (
      <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="300" height="360" fill="#f8e7ea" />
        <path d="M118 210h64l14 92H104z" fill="#fbf6ef" stroke="#e6c98a" />
        <circle cx="150" cy="150" r="28" fill="#f3c1c8" />
        <circle cx="112" cy="168" r="22" fill="#e7a8b8" />
        <circle cx="188" cy="166" r="22" fill="#e6d4f4" />
        <circle cx="150" cy="132" r="16" fill="#f0d7a2" />
        <circle cx="150" cy="150" r="6" fill="#c6a15b" />
      </svg>
    )
  }
  if (variant === 5) {
    return (
      <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="300" height="360" fill="#1a1230" />
        <circle cx="70" cy="120" r="28" fill="#f3c1c8" opacity="0.35" />
        <circle cx="210" cy="90" r="40" fill="#e6c98a" opacity="0.28" />
        <circle cx="150" cy="150" r="22" fill="#d9c8ef" opacity="0.4" />
        <path d="M20 250h40v70H20zM70 220h36v100H70zM120 236h28v84h-28zM168 200h44v120h-44zM230 228h40v92h-40z" fill="#2a1845" />
        <rect x="34" y="270" width="6" height="8" fill="#f6e7c4" />
        <rect x="86" y="246" width="6" height="8" fill="#f3c1c8" />
        <rect x="190" y="230" width="6" height="8" fill="#e6c98a" />
        <rect x="246" y="252" width="6" height="8" fill="#fff6ea" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="300" height="360" fill="#f3e4ea" />
      <path d="M150 70v48" stroke="#c6a15b" strokeWidth="2" />
      <circle cx="150" cy="168" r="54" fill="none" stroke="#c6a15b" strokeWidth="3" />
      <path d="M150 196c-16-12-28-12-28-24a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 12-12 12-16 24z" fill="#e39aab" />
      <circle cx="70" cy="90" r="8" fill="#f3c1c8" />
      <circle cx="230" cy="250" r="10" fill="#e6d4f4" />
    </svg>
  )
}

export function GiftArt({ variant }: { variant: 1 | 2 | 3 }) {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 240 240" aria-hidden>
        <rect width="240" height="240" rx="18" fill="#fff6f2" />
        <circle cx="120" cy="118" r="34" fill="#f3c1c8" />
        <circle cx="92" cy="128" r="24" fill="#e7a8b8" />
        <circle cx="148" cy="126" r="24" fill="#e6d4f4" />
        <circle cx="120" cy="108" r="14" fill="#f0d7a2" />
        <path d="M120 150v46" stroke="#7d9a78" strokeWidth="3" />
      </svg>
    )
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 240 240" aria-hidden>
        <rect width="240" height="240" rx="18" fill="#f7f1fb" />
        <path d="M78 78h84v110H78z" fill="#fffaf6" stroke="#d9c8ef" strokeWidth="3" />
        <path d="M78 78h84v16H78z" fill="#e6d4f4" />
        <circle cx="108" cy="140" r="4" fill="#e6c98a" />
        <circle cx="132" cy="128" r="3" fill="#f3c1c8" />
        <circle cx="124" cy="156" r="3.5" fill="#c6a15b" />
        <circle cx="146" cy="148" r="2.5" fill="#e7a8b8" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 240 240" aria-hidden>
      <rect width="240" height="240" rx="18" fill="#fff4ee" />
      <path d="M64 92h112l-10 78H74z" fill="#f6d3c4" />
      <path d="M64 92l56 34 56-34" fill="#f3c1c8" />
      <path d="M120 126v44" stroke="#c6a15b" strokeWidth="4" />
      <circle cx="120" cy="118" r="10" fill="#e39aab" />
    </svg>
  )
}
