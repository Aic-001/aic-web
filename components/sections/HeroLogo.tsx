"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Logo della hero: scorrendo, si muove più lentamente del testo (che gli passa sopra)
// e sfuma fino a sparire.
export default function HeroLogo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const fadeDistance = el.offsetHeight * 0.9;
      el.style.opacity = String(Math.max(0, 1 - y / fadeDistance));
      if (!reduceMotion) el.style.transform = `translate3d(0, ${y * 0.6}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="relative z-0 flex justify-center mb-10 will-change-transform">
      <Image
        src="/logo-aic-hero.png"
        alt="Logo AIC"
        width={797}
        height={469}
        className="w-[540px] md:w-[797px] max-w-full h-auto"
        priority
      />
    </div>
  );
}
