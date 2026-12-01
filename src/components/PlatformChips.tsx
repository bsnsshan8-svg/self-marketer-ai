import type { CSSProperties, ReactNode } from "react";

function Icon({ children, label }: { children: ReactNode; label: string }) {
  return <svg viewBox="0 0 32 32" role="img" aria-label={label} focusable="false">{children}</svg>;
}

const icons: Record<string, ReactNode> = {
  whatsapp: <><path fill="#22C58B" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Z"/><path fill="#fff" d="M23.2 19.4c-.4-.2-2.1-1-2.4-1.1-.3-.1-.6-.2-.8.2l-1.1 1.4c-.2.3-.5.3-.9.1-2.1-1-3.6-2.1-4.7-4.4-.2-.4.1-.5.3-.7l.7-.9c.2-.2.1-.5 0-.7l-1.1-2.6c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.4 1.4-1.4 3.4s1.5 3.9 1.7 4.2c.2.3 2.7 4.4 6.8 5.8 2.5.9 3.5.9 4.7.8.8-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.3-.8-.4Z"/></>,
  facebook: <><path fill="#003DF5" d="M16 2a14 14 0 1 0 0 28 14 14 0 0 0 0-28Z"/><path fill="#fff" d="M19.8 16.8h-3.1V27h-4.1V16.8h-2.1v-3.5h2.1V11c0-3 1.4-4.7 4.7-4.7h2.9v3.6h-1.8c-1.4 0-1.5.5-1.5 1.4v2h3.4l-.5 3.5Z"/></>,
  instagram: <><rect x="3" y="3" width="26" height="26" rx="8" fill="#7C5CFF"/><rect x="7" y="7" width="18" height="18" rx="6" fill="none" stroke="#fff" strokeWidth="2.4"/><circle cx="16" cy="16" r="4.3" fill="none" stroke="#fff" strokeWidth="2.4"/><circle cx="22.2" cy="9.9" r="1.4" fill="#FFB020"/></>,
  google: <><path fill="#4285F4" d="M27 16.6c0-1-.1-1.8-.3-2.6H16v4.8h6.2c-.3 2.1-2.4 5.1-6.2 5.1a6.8 6.8 0 0 1 0-13.6c1.9 0 3.2.8 4 1.5l3.4-3.3A11.5 11.5 0 0 0 16 4.7a11.4 11.4 0 0 0 0 22.8c6.6 0 11-4.6 11-10.9Z"/><path fill="#22C58B" d="M6.1 10.2A11.4 11.4 0 0 0 4.6 16c0 2.1.5 4.1 1.5 5.8l5-3.8a6.8 6.8 0 0 1 0-4.2l-5-3.6Z"/><path fill="#FFB020" d="M16 4.7c3.2 0 5.4 1.4 6.6 2.6l-3.3 3.3c-.9-.8-2-1.3-3.3-1.3-2.4 0-4.4 1.5-5.3 3.7l-5-3.8A11.4 11.4 0 0 1 16 4.7Z"/><path fill="#FF6B5E" d="M16 27.5c3 0 5.5-1 7.3-2.7l-4-3.1c-1 .7-2.1 1.1-3.3 1.1-2.5 0-4.6-1.7-5.3-4l-5 3.8c1.9 3.8 5.9 4.9 10.3 4.9Z"/></>,
  business: <><path fill="#003DF5" d="M16 2a11 11 0 0 0-11 11c0 8.2 11 17 11 17s11-8.8 11-17A11 11 0 0 0 16 2Z"/><circle cx="16" cy="13" r="5.2" fill="#F5F7FF"/><path fill="#FF6B5E" d="M13 10h6v6h-6z"/><path fill="#FFB020" d="M16 10h3v3h-3z"/></>,
  maps: <><path fill="#22C58B" d="M16 2a11 11 0 0 0-11 11c0 8.2 11 17 11 17s11-8.8 11-17A11 11 0 0 0 16 2Z"/><path fill="#003DF5" d="M16 2a11 11 0 0 0-11 11c0 1.5.4 3 1 4.4L16 13V2Z"/><path fill="#FFB020" d="M16 2a11 11 0 0 1 11 11c0 1.5-.4 3-1 4.4L16 13V2Z"/><circle cx="16" cy="13" r="4.2" fill="#F5F7FF"/></>,
};

const chips = [
  { id: "whatsapp", label: "WhatsApp", speed: -42, duration: 5.4 },
  { id: "facebook", label: "Facebook", speed: 32, duration: 6.1 },
  { id: "instagram", label: "Instagram", speed: -24, duration: 5.8 },
  { id: "google", label: "Google", speed: 45, duration: 6.5 },
  { id: "business", label: "Google Business Profile", speed: -35, duration: 5.6 },
  { id: "maps", label: "Google Maps", speed: 27, duration: 6.8 },
  { id: "reviews", label: "Five star reviews", speed: -30, duration: 6.2 },
];

export function PlatformChips() {
  return <div className="platform-orbits" aria-label="Platforms we work with">{chips.map((chip, index) => <div className={`platform-parallax platform-${chip.id}`} data-parallax={chip.speed} key={chip.id}>
    <span className="hero-platform-chip" role="img" aria-label={chip.label} style={{ "--float-duration": `${chip.duration}s`, "--float-delay": `${index * -0.7}s` } as CSSProperties}>
      {chip.id === "reviews" ? <span className="review-stars" aria-hidden="true">★★★★★</span> : <Icon label={chip.label}>{icons[chip.id]}</Icon>}
    </span>
  </div>)}</div>;
}
