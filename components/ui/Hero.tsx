"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import MicroSlats from "@/components/MicroSlats";
import { useTheme } from "@/context/ThemeProvider";
import CalBooking from "./CalBooking";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// Portfolio stats: yahin se update karo (apne real numbers daalna)
const STATS = {
  projects: 8,
  hours: 3562,
  services: 12,
};

const TAGS = ["Full-stack", "TypeScript", "Next.js", "Docker", "Self-hosted"];

const fmt = (n: number) => n.toLocaleString("en-US");

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);

  return value;
}

export default function Hero() {
  const { dark } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const projects = useCountUp(STATS.projects, mounted);
  const hours = useCountUp(STATS.hours, mounted, 1600);
  const services = useCountUp(STATS.services, mounted, 2200);

  // Black & white palette
  const bg = dark ? "#000000" : "#ffffff";
  const slat = dark ? "#d4d4d4" : "#171717";
  const glint = dark ? "#ffffff" : "#000000";

  const muted = dark ? "text-white/55" : "text-neutral-500";

  const glass = [
    "border backdrop-blur-2xl backdrop-saturate-150",
    dark
      ? "border-white/10 bg-white/[0.045] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]"
      : "border-white/80 bg-white/55 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]",
  ].join(" ");

  // Fade-up entrance
  const rv = (delay: number, extra = "") => ({
    className: [
      "transition-all duration-1000 motion-reduce:transition-none",
      EASE,
      mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
      extra,
    ].join(" "),
    style: { transitionDelay: `${delay}ms` },
  });

  // Word-by-word blur reveal for the heading
  const shimmerImage = dark
    ? "linear-gradient(100deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.62) 36%, #ffffff 50%, rgba(255,255,255,0.62) 64%, rgba(255,255,255,0.62) 100%)"
    : "linear-gradient(100deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.6) 36%, #0a0a0a 50%, rgba(10,10,10,0.6) 64%, rgba(10,10,10,0.6) 100%)";

  const renderWords = (text: string, startIndex: number, shimmer = false) =>
    text.split(" ").map((word, i) => {
      const n = startIndex + i;
      return (
        <span
          key={`${word}-${n}`}
          className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom last:mr-0"
        >
          <span
            className={[
              "inline-block transition-all duration-[1100ms] motion-reduce:transition-none",
              EASE,
              mounted
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-full opacity-0 blur-md",
              shimmer ? "hero-anim hero-shimmer" : "",
            ].join(" ")}
            style={{
              transitionDelay: `${200 + n * 110}ms`,
              ...(shimmer
                ? {
                    backgroundImage: shimmerImage,
                    backgroundSize: "250% 100%",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                    animationDelay: `${-n * 0.6}s`,
                  }
                : undefined),
            }}
          >
            {word}
          </span>
        </span>
      );
    });

  const marqueeItems = [...TAGS, ...TAGS];

  return (
    <section
      id="home"
      className={[
        "relative isolate flex min-h-svh items-center justify-center overflow-hidden px-5 pb-20 pt-32 sm:px-6",
        "transition-colors duration-700",
        dark ? "bg-black text-white" : "bg-white text-neutral-950",
      ].join(" ")}
    >
      <style>{`
        @keyframes hero-marquee { to { transform: translateX(-50%); } }
        @keyframes hero-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        .hero-marquee { animation: hero-marquee 22s linear infinite; }
        .hero-shimmer { animation: hero-shimmer 7s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-marquee, .hero-shimmer { animation: none !important; }
        }
      `}</style>

      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <MicroSlats
          preset="swell"
          color={slat}
          glintColor={glint}
          backgroundColor={bg}
          slatWidth={10}
          slatHeight={25}
          gap={3}
          roundness={0.75}
          interactive
          cursorStrength={1}
          cursorSize={40}
          swirl={0}
          trail={1.4}
          lean={0}
          intro
          scale={1.5}
          speed={0.6}
          direction={250}
          chop={0.55}
          stretch={0}
          glint={0.7}
          contrast={1.25}
          perspective={0.55}
          fog={0.55}
          introDuration={1.5}
          paused={false}
        />
      </div>

      {/* Readability veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse 75% 60% at 50% 48%, ${bg}d9 0%, ${bg}8c 55%, transparent 100%), linear-gradient(to bottom, transparent 78%, ${bg} 100%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Tag marquee */}
        <div
          {...rv(
            0,
            `${glass} relative w-full max-w-md overflow-hidden rounded-full py-2.5`,
          )}
          style={{
            ...rv(0).style,
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)",
          }}
        >
          <div className="hero-marquee flex w-max items-center">
            {marqueeItems.map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className={`flex items-center text-[11px] font-medium uppercase tracking-[0.2em] sm:text-xs ${muted}`}
              >
                <span className="px-4">{tag}</span>
                <span
                  aria-hidden="true"
                  className={`size-1 rounded-full ${dark ? "bg-white/30" : "bg-neutral-300"}`}
                />
              </span>
            ))}
          </div>
        </div>

        {/* Heading */}
        <h1 className="mt-9 text-[clamp(2.6rem,9vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.055em]">
          <span className="block">
            {renderWords("Full-stack developer.", 0)}
          </span>
          <span className="block">
            {renderWords("Building it end to end.", 2, true)}
          </span>
        </h1>

        {/* Stats strip */}
        <div
          {...rv(
            700,
            `${glass} mt-12 grid w-full grid-cols-2 overflow-hidden rounded-[28px] sm:grid-cols-[1.5fr_1fr_1fr]`,
          )}
        >
          <div className="col-span-2 px-6 py-7 text-center sm:col-span-1 sm:py-9">
            <p
              className={`text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
            >
              Projects built
            </p>
            <p className="mt-2 text-[clamp(3.5rem,11vw,6rem)] font-medium leading-none tabular-nums tracking-[-0.06em]">
              {fmt(projects)}
            </p>
          </div>

          <div
            className={`border-t px-6 py-6 text-center sm:border-l sm:border-t-0 sm:py-9 ${dark ? "border-white/10" : "border-black/[0.07]"}`}
          >
            <p
              className={`text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
            >
              Hours coding
            </p>
            <p className="mt-2 text-3xl font-medium leading-none tabular-nums tracking-[-0.04em] sm:text-4xl">
              {fmt(hours)}
            </p>
          </div>

          <div
            className={`border-l border-t px-6 py-6 text-center sm:border-t-0 sm:py-9 ${dark ? "border-white/10" : "border-black/[0.07]"}`}
          >
            <p
              className={`text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
            >
              Self-hosted
            </p>
            <p className="mt-2 text-3xl font-medium leading-none tabular-nums tracking-[-0.04em] sm:text-4xl">
              {fmt(services)}
            </p>
          </div>
        </div>

        {/* Description */}
        <p
          {...rv(
            900,
            `mt-9 max-w-xl text-[15px] leading-relaxed sm:text-lg ${dark ? "text-white/60" : "text-neutral-600"}`,
          )}
        >
          I build production-grade apps with MERN and TypeScript, and run the
          infrastructure under them on my own homelab with Docker.
        </p>

        {/* CTAs */}
        <div
          {...rv(1100, "mt-8 flex flex-wrap items-center justify-center gap-3")}
        >
          <CalBooking />
          <a
            href="#contact"
            className={[
              "group inline-flex items-center gap-1.5 rounded-full border px-6 py-3 text-sm font-medium outline-none backdrop-blur-xl",
              "transition-all duration-300 hover:scale-[1.04] active:scale-95",
              "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
              dark
                ? "border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]"
                : "border-black/10 bg-white/60 text-neutral-900 hover:bg-white/90",
            ].join(" ")}
          >
            Get in touch
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
