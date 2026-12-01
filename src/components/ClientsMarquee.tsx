import { useState } from "react";
import { clients } from "../lib/client-results";
import { GraphicTitle } from "./Graphics";

const LOGOS: Record<string, string> = {
  tiptop: "/logos/tiptop.webp",
  towmates: "/logos/towmates.webp",
  lighteststouch: "/logos/lighteststouch.webp",
  vehiclerecovery999: "/logos/vehiclerecovery999.webp",
  webuydeadstocks: "https://webuydeadstocks.com/logo.png",
  anaajpur: "https://www.anaajpur.com/cdn/shop/t/6/assets/logo.png?v=108981104758807501521603189626",
};

export function ClientChip({ file, decorative = false }: { file: string; decorative?: boolean }) {
  const client = clients.find(item => item.file === file);
  const [failed, setFailed] = useState(false);
  if (!client) return null;
  const src = LOGOS[file];
  return <span className="client-logo">
    {src && !failed
      ? <img className="client-logo-img" src={src} alt={decorative ? "" : client.name} height={56} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      : <span className="client-wordmark" aria-hidden={decorative || undefined}>{client.name}</span>}
  </span>;
}

export function ClientsMarquee() {
  const rows = [clients.slice(0, 7), clients.slice(7)];
  return <section className="clients-section" aria-labelledby="clients-title">
    <div className="wrap clients-heading"><small className="graphic-eyebrow">Our clients <span>01 / BRANDS</span></small><div id="clients-title"><GraphicTitle>Brands we've worked with</GraphicTitle></div></div>
    <div className="clients-rows">{rows.map((row, index) => <div className={`clients-marquee clients-row-${index}`} key={index}>
      <div className="clients-track">{[0, 1].map(copy => <ul key={copy} aria-label={copy === 0 ? `Client logos, row ${index + 1}` : undefined} aria-hidden={copy === 1 ? true : undefined}>{row.map(client => <li key={client.file}><ClientChip file={client.file} decorative={copy === 1} /></li>)}</ul>)}</div>
    </div>)}</div>
  </section>;
}
export function TrustStrip() {
  return <section className="trust-strip" aria-label="Brands we have worked with">
    <small>BUSINESSES WE'VE HELPED GET FOUND</small>
    <div className="clients-marquee"><div className="clients-track">{[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>{clients.map(client => <li key={client.file}><ClientChip file={client.file} decorative={copy === 1} /></li>)}</ul>)}</div></div>
  </section>;
}
