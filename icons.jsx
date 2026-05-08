/* Inline SVG icons — keep stroke 1.5, currentColor */
const Icon = {
  Whatsapp: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...p}>
      <path d="M19.11 4.92A9.93 9.93 0 0 0 12.05 2C6.55 2 2.08 6.47 2.08 11.97c0 1.76.46 3.47 1.34 4.98L2 22l5.2-1.36a9.96 9.96 0 0 0 4.85 1.24h.01c5.5 0 9.97-4.47 9.97-9.97 0-2.66-1.04-5.16-2.92-7.04Zm-7.06 15.32a8.27 8.27 0 0 1-4.21-1.15l-.3-.18-3.08.81.82-3-.2-.31a8.27 8.27 0 1 1 15.34-4.43c0 4.57-3.71 8.26-8.37 8.26Zm4.55-6.18c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.55.13-.16.25-.64.81-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24a7.5 7.5 0 0 1-1.39-1.73c-.14-.25-.01-.39.11-.51.11-.11.25-.29.38-.43.13-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.55.13.16 1.74 2.66 4.22 3.73.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.18-.48-.31Z"/>
    </svg>
  ),
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r=".9" fill="currentColor"/>
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M12 22s7-7.58 7-13a7 7 0 1 0-14 0c0 5.42 7 13 7 13Z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 2"/>
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"/>
    </svg>
  ),
  Scissor: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <circle cx="6" cy="6" r="3"/>
      <circle cx="6" cy="18" r="3"/>
      <path d="M8.1 7.9 20 20M8.1 16.1 20 4M14 12l6 4M14 12 8.1 7.9"/>
    </svg>
  ),
  Razor: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M3 21 14 10l4 4L7 25"/>
      <path d="M14 10l3-3a2.83 2.83 0 0 1 4 4l-3 3"/>
    </svg>
  ),
  Beard: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M5 6c0 8 3 13 7 13s7-5 7-13"/>
      <path d="M9 11c.6.5 1.5 1 3 1s2.4-.5 3-1"/>
      <path d="M9 8h.01M15 8h.01"/>
    </svg>
  ),
  Sparkle: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...p}>
      <path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2z"/>
    </svg>
  ),
  Combo: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <circle cx="6" cy="8" r="2.5"/>
      <path d="M8 9l10 8M14 12l4 -3"/>
      <path d="M5 18c0 0 3 1 7-1"/>
    </svg>
  ),
  Fade: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M4 18h2M4 14h4M4 10h6M4 6h8"/>
      <path d="M14 6c4 0 6 4 6 6s-2 6-6 6"/>
    </svg>
  ),
  Crown: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z"/>
    </svg>
  ),
  Quote: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...p}>
      <path d="M7 7h4v4H8c0 2 .8 3 3 3v3c-4 0-6-2-6-6V7zm9 0h4v4h-3c0 2 .8 3 3 3v3c-4 0-6-2-6-6V7z"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>
  ),
  Menu: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>
  ),
  Close: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M6 6l12 12M18 6 6 18"/>
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <path d="M5 12l4 4 10-10"/>
    </svg>
  ),
  Camera: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="1em" height="1em" {...p}>
      <rect x="3" y="6" width="18" height="14" rx="2"/>
      <path d="M9 6l1.5-2h3L15 6"/>
      <circle cx="12" cy="13" r="3.5"/>
    </svg>
  ),
};

/* Map service icon name → component */
const serviceIconFor = (key) => {
  const map = {
    scissor: <Icon.Scissor className="text-gold" />,
    fade:    <Icon.Fade    className="text-gold" />,
    beard:   <Icon.Beard   className="text-gold" />,
    combo:   <Icon.Combo   className="text-gold" />,
    spark:   <Icon.Sparkle className="text-gold" />,
    razor:   <Icon.Razor   className="text-gold" />,
  };
  return map[key] || <Icon.Scissor className="text-gold" />;
};

window.Icon = Icon;
window.serviceIconFor = serviceIconFor;
