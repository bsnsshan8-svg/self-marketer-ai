import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionSystem() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".flash-site");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add("motion-ready");
    const cleanups: Array<() => void> = [];
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false, touchMultiplier: 1 });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { duration: 1.05, ease: "power4.out" } })
        .fromTo(".hero-word", { yPercent: 115, clipPath: "inset(0 0 100% 0)" }, { yPercent: 0, clipPath: "inset(0 0 0% 0)", stagger: 0.07 });

      gsap.utils.toArray<HTMLElement>(".graphic-title, .proof-wall-title, .done-system-title, .closing-inner h2").forEach(title => {
        gsap.fromTo(title, { y: 54, clipPath: "inset(0 0 100% 0)" }, { y: 0, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power4.out", scrollTrigger: { trigger: title, start: "top 88%", toggleActions: "play none none reverse" } });
      });
      gsap.utils.toArray<HTMLElement>(".section-number-fill").forEach(number => {
        gsap.fromTo(number, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: number, start: "top 92%", end: "top 42%", scrub: 0.7 } });
      });
      gsap.utils.toArray<HTMLElement>(".proof-image-trigger img, .work-image-wrap img").forEach(image => {
        gsap.fromTo(image, { scale: 1.15, clipPath: "inset(10% 0 10% 0)" }, { scale: 1, clipPath: "inset(0% 0 0% 0)", duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: image, start: "top 92%", toggleActions: "play none none reverse" } });
      });
    }, root);

    const media = gsap.matchMedia();
    media.add("(min-width: 768px)", () => {
      const hero = root.querySelector<HTMLElement>(".hero-flash");
      if (hero) {
        gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "+=45%", scrub: 0.7, pin: true, pinSpacing: true, anticipatePin: 1 } })
          .to(".hero-flash-copy", { y: -80, ease: "none" }, 0)
          .to(".hero-coin-field", { scale: 1.14, rotate: 7, ease: "none" }, 0)
          .to(".hero-flash .cinematic-bottom", { y: -25, opacity: 0.35, ease: "none" }, 0);
      }
      const paths = root.querySelector<HTMLElement>(".paths-section");
      const viewport = root.querySelector<HTMLElement>(".paths-viewport");
      const pathTrack = root.querySelector<HTMLElement>(".paths-track");
      if (paths && viewport && pathTrack) {
        gsap.to(pathTrack, { x: () => -Math.max(0, pathTrack.scrollWidth - viewport.clientWidth), ease: "none", scrollTrigger: { trigger: paths, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true } });
      }
      const handbook = root.querySelector<HTMLElement>(".handbook-section");
      const cards = gsap.utils.toArray<HTMLElement>(".handbook-module-card");
      if (handbook && cards.length === 3) {
        const stack = gsap.timeline({ scrollTrigger: { trigger: handbook, start: "top top", end: "bottom bottom", scrub: 0.8 } });
        stack.fromTo(cards[1]!, { yPercent: 125 }, { yPercent: 5, ease: "none" }, 0)
          .to(cards[0]!, { scale: 0.96, y: -8, ease: "none" }, 0)
          .fromTo(cards[2]!, { yPercent: 125 }, { yPercent: 10, ease: "none" }, 0.42)
          .to(cards[1]!, { scale: 0.97, ease: "none" }, 0.42);
      }
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach(layer => {
        const distance = Number(layer.dataset["parallax"] ?? 0);
        gsap.fromTo(layer, { y: -distance }, { y: distance, ease: "none", scrollTrigger: { trigger: layer.closest("section") ?? layer, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });
      gsap.utils.toArray<HTMLElement>(".proof-screenshot-card").forEach((card, index) => {
        gsap.fromTo(card, { y: index % 2 ? 44 : -18 }, { y: index % 2 ? -44 : 18, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.9 } });
      });
    });

    const marquees = gsap.utils.toArray<HTMLElement>(".clients-track, .proof-track, .word-ticker-track").map(track => {
      const reverse = !!track.closest(".clients-row-1");
      const tween = gsap.fromTo(track, { xPercent: reverse ? -50 : 0 }, { xPercent: reverse ? 0 : -50, duration: track.classList.contains("word-ticker-track") ? 34 : 42, repeat: -1, ease: "none" });
      const parent = track.parentElement;
      const pause = () => tween.pause();
      const resume = () => tween.resume();
      parent?.addEventListener("pointerenter", pause);
      parent?.addEventListener("pointerleave", resume);
      cleanups.push(() => { parent?.removeEventListener("pointerenter", pause); parent?.removeEventListener("pointerleave", resume); tween.kill(); });
      return tween;
    });
    let direction = 1;
    const onScroll = ({ velocity }: { velocity: number }) => {
      if (Math.abs(velocity) > 0.05) direction = velocity < 0 ? -1 : 1;
      const speed = 1 + Math.min(3, Math.abs(velocity) * 0.09);
      marquees.forEach(tween => tween.timeScale(direction * speed));
    };
    lenis.on("scroll", onScroll);

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      gsap.utils.toArray<HTMLElement>(".btn, .cinematic-btn, .path-button, .closing-main-button, .header-book").forEach(button => {
        const move = (event: PointerEvent) => {
          const box = button.getBoundingClientRect();
          gsap.to(button, { x: (event.clientX - box.left - box.width / 2) * 0.12, y: (event.clientY - box.top - box.height / 2) * 0.16, duration: 0.35, ease: "power3.out", willChange: "transform" });
        };
        const leave = () => gsap.to(button, { x: 0, y: 0, duration: 0.55, ease: "power3.out", willChange: "auto" });
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", leave);
        cleanups.push(() => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", leave); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    const images = Array.from(root.querySelectorAll("img"));
    images.forEach(image => { if (!image.complete) image.addEventListener("load", refresh, { once: true }); });
    window.addEventListener("load", refresh, { once: true });
    void document.fonts.ready.then(refresh);
    const refreshTimer = window.setTimeout(refresh, 250);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      images.forEach(image => image.removeEventListener("load", refresh));
      lenis.off("scroll", onScroll);
      lenis.off("scroll", ScrollTrigger.update);
      cleanups.forEach(cleanup => cleanup());
      media.revert();
      context.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.remove("motion-ready");
    };
  }, []);
  return null;
}
