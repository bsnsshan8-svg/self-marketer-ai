import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll } from "framer-motion";
import { useMotionPreference } from "../hooks/use-motion-preference";
import { coinYawDegrees } from "../lib/coin-motion";

const CoinScene = lazy(() => import("./CoinScene"));

class CoinBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function CSSCoin() {
  return <div className="css-coin-spin"><div className="css-coin">
    {Array.from({ length: 13 }, (_, i) => <i className={`coin-rim rim-${i}`} key={i} />)}
    <img className="coin-face coin-front" src="/logo.png" width={512} height={512} alt="" />
    <div className="coin-face coin-back"><img src="/logo.png" width={512} height={512} alt="" /></div>
  </div></div>;
}

export function Coin3D({ small = false }: { small?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px" });
  const reduced = useMotionPreference();
  const [webgl, setWebgl] = useState(false);
  const [narrow, setNarrow] = useState(true);
  const [slow, setSlow] = useState(false);
  const [ready, setReady] = useState(false);
  const [colors, setColors] = useState({ rim: "", highlight: "" });
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const { scrollYProgress } = useScroll();
  const onSlow = useCallback(() => setSlow(true), []);
  const onReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    const style = getComputedStyle(document.documentElement);
    setColors({ rim: style.getPropertyValue("--blue").trim(), highlight: style.getPropertyValue("--color-soft-accent").trim() });
    if (!query.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("webgl2");
        setWebgl(!!context);
        context?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch { setWebgl(false); }
    }
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => scrollYProgress.on("change", value => {
    progress.current = value;
  }), [scrollYProgress]);
  useAnimationFrame(time => {
    if (reduced || !inView) return;
    rotateY.set(coinYawDegrees(time / 1000, progress.current, narrow ? 0 : pointer.current.x));
  });
  const useCanvas = webgl && !narrow && !reduced && !slow && inView;
  const fallback = <motion.div className="coin-css-layer" style={reduced ? {} : { rotateX, rotateY }}><CSSCoin /></motion.div>;
  return <div ref={ref} className={`coin-stage${small ? " coin-small" : ""}${reduced ? " coin-static" : ""}`} role="img" aria-label="Self Marketer AI three-dimensional logo coin" data-coin-mode={useCanvas ? "r3f" : reduced ? "static" : "css"} data-scene-ready={ready ? "true" : undefined}
    onPointerMove={event => {
      if (narrow || reduced || !window.matchMedia("(pointer: fine)").matches) return;
      const box = event.currentTarget.getBoundingClientRect();
      pointer.current = { x: ((event.clientX - box.left) / box.width - 0.5) * 2, y: ((event.clientY - box.top) / box.height - 0.5) * 2 };
       rotateX.set(pointer.current.y * 10);
     }} onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; rotateX.set(0); }}>
    <div className="coin-shadow" />
    {useCanvas ? <CoinBoundary fallback={fallback}><Suspense fallback={fallback}><CoinScene progress={progress} pointer={pointer} onSlow={onSlow} onReady={onReady} rimColor={colors.rim} highlightColor={colors.highlight} /></Suspense></CoinBoundary> : fallback}
  </div>;
}
