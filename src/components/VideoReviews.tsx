import { useState } from "react";
import { GraphicTitle } from "./Graphics";

// Edit titles here when you have the client names.
export const videoReviews = [
  { id: "yBcfTxn5WU8", title: "Owen Burrows, Director, BOE House Limited" },
  { id: "JL-Z5SkzpGM", title: "Haider Al Younis, Manager, Tiptop-Einrichtung" },
  { id: "5CZLtJtsEAM", title: "Hashim Saeed, CEO, webuydeadstock" },
] as const;

function VideoCard({ id, title, index }: { id: string; title: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  return <article className="vr-card">
    <div className="vr-frame">
      {playing
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <button type="button" className="vr-thumb" onClick={() => setPlaying(true)} aria-label={`Play video review ${index + 1}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`${title} thumbnail`} width={480} height={360} loading="lazy" decoding="async" />
            <span className="vr-play" aria-hidden="true" />
          </button>}
    </div>
    <h3>{title}</h3>
  </article>;
}

export function VideoReviews() {
  return <section className="vr-section" id="reviews" aria-labelledby="vr-title">
    <div className="wrap">
      <div className="vr-heading"><small className="graphic-eyebrow">CLIENT VIDEO REVIEWS <span>REVIEWS</span></small><div id="vr-title"><GraphicTitle>Hear it from them</GraphicTitle></div><p>Real clients, in their own words.</p></div>
      <div className="vr-grid">{videoReviews.map((v, i) => <VideoCard key={v.id} id={v.id} title={v.title} index={i} />)}</div>
    </div>
  </section>;
}
