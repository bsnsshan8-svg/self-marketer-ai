import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";
import { useMotionPreference } from "../hooks/use-motion-preference";
import { GraphicTitle } from "./Graphics";

export const videoReviews = [
  { id: "yBcfTxn5WU8", title: "Client review 1" },
  { id: "JL-Z5SkzpGM", title: "Client review 2" },
  { id: "5CZLtJtsEAM", title: "Client review 3" },
] as const;

function VideoCard({ id, title, index }: { id: string; title: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useMotionPreference();
  const [playing, setPlaying] = useState(false);
  return <div ref={ref}><motion.article className="video-card" initial={false} animate={visible || reduced ? { opacity: 1, y: 0 } : { opacity: 0.001, y: 40 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : index * 0.1, ease: [0.16, 1, 0.3, 1] }}>
    <div className="video-frame">{playing
      ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      : <button type="button" className="video-facade" aria-label={`Play video review ${index + 1}`} onClick={() => setPlaying(true)}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`${title} video thumbnail`} width={480} height={360} loading="lazy" decoding="async" />
          <span className="video-play" aria-hidden="true"><Play /></span>
        </button>}</div>
    <h3>{title}</h3>
  </motion.article></div>;
}

export function VideoReviews() {
  return <section className="video-reviews" id="reviews" aria-labelledby="reviews-title"><div className="wrap">
    <small className="graphic-eyebrow">Client video reviews</small>
    <div id="reviews-title"><GraphicTitle>Hear it from them</GraphicTitle></div>
    <div className="video-grid">{videoReviews.map((v, i) => <VideoCard key={v.id} id={v.id} title={v.title} index={i} />)}</div>
  </div></section>;
}
