"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/context/ThemeProvider";

const EASE = "cubic-bezier(0.22,1,0.36,1)";

const HEADING =
  "I build products end to end, from the UI to the server it runs on.";

const PARAGRAPHS = [
  "I\u2019m a full-stack developer and student who builds production-grade apps with MERN and TypeScript, from the interface to the API behind it.",
  "I also run my own infrastructure on a homelab with Docker, so I know where my code actually runs and how it gets there.",
];

// Photo ki jagah terminal card: yahin se lines badlo
const TERMINAL_TITLE = "~/prince";
const TERMINAL = [
  { cmd: "whoami", out: "prince chaurasiya" },
  { cmd: "role", out: "full-stack developer" },
  { cmd: "stack", out: "MERN, TypeScript, Next.js, NestJS" },
  { cmd: "infra", out: "Docker, self-hosted homelab" },
  { cmd: "now", out: "building DockForge" },
];

const SLAT_HEIGHTS = [38, 62, 100, 74, 48, 86, 56];

function useInViewOnce<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, seen] as const;
}

export default function About() {
  const { dark } = useTheme();

  const [sectionRef, seen] = useInViewOnce<HTMLElement>(0.15);

  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Words for scroll-linked reveal
  const words = PARAGRAPHS.flatMap((p, pi) =>
    p.split(" ").map((w) => ({ w, pi })),
  );
  const total = words.length;
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(total);
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const el = textRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      const next = Math.round(Math.min(1, Math.max(0, p)) * total);
      setLit((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  // Card tilt (ref se, taaki re-render na ho)
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (el)
      el.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
  };

  const muted = dark ? "text-white/55" : "text-neutral-500";

  const glass = [
    "border backdrop-blur-2xl backdrop-saturate-150",
    dark
      ? "border-white/10 bg-white/[0.045] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]"
      : "border-white/80 bg-white/60 shadow-[0_30px_80px_-34px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.95)]",
  ].join(" ");

  const reveal = (delay: number) => ({
    className: [
      "transition-all duration-1000 motion-reduce:transition-none",
      seen
        ? "translate-y-0 opacity-100 blur-0"
        : "translate-y-6 opacity-0 blur-sm",
    ].join(" "),
    style: { transitionDelay: `${delay}ms`, transitionTimingFunction: EASE },
  });

  let wordIndex = 0;

  return (
    <section
      id="about"
      ref={sectionRef}
      className={[
        "relative px-5 py-24 transition-colors duration-700 sm:px-6 sm:py-36",
        dark ? "bg-black text-white" : "bg-white text-neutral-950",
      ].join(" ")}
    >
      <style>{`
        @keyframes about-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .about-cursor { animation: about-blink 1.1s steps(1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .about-cursor { animation: none; }
        }
      `}</style>

      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-24">
        {/* Terminal card (photo ki jagah) */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <div
            {...reveal(0)}
            className={`${reveal(0).className} mx-auto flex w-full max-w-[380px] items-stretch gap-3 lg:mx-0`}
          >
            {/* Slat strip */}
            <div
              aria-hidden="true"
              className="flex w-2.5 shrink-0 flex-col justify-between py-6"
            >
              {SLAT_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className="block h-6 origin-left rounded-full transition-transform duration-1000 motion-reduce:transition-none"
                  style={{
                    width: "100%",
                    transform: seen ? `scaleX(1)` : "scaleX(0.2)",
                    transitionDelay: `${300 + i * 90}ms`,
                    transitionTimingFunction: EASE,
                    opacity: 0.25 + (h / 100) * 0.75,
                    backgroundColor: dark ? "#ffffff" : "#0a0a0a",
                  }}
                />
              ))}
            </div>

            <div
              ref={cardRef}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              className={`${glass} relative w-full rounded-[32px] p-2.5 will-change-transform`}
              style={{
                transition: `transform 600ms ${EASE}`,
                transform: "perspective(900px) rotateY(0deg) rotateX(0deg)",
              }}
            >
              <div
                className={[
                  "relative flex aspect-[4/5] w-full flex-col overflow-hidden rounded-[24px] text-white",
                  dark ? "bg-neutral-900" : "bg-neutral-950",
                ].join(" ")}
              >
                {/* Window bar */}
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="ml-3 font-mono text-xs text-white/40">
                    {TERMINAL_TITLE}
                  </span>
                </div>

                {/* Lines */}
                <div className="flex flex-1 flex-col justify-center gap-5 px-5 py-6 font-mono text-[13px] leading-relaxed sm:text-sm">
                  {TERMINAL.map((line, i) => (
                    <div
                      key={line.cmd}
                      className={[
                        "transition-all duration-700 motion-reduce:transition-none",
                        seen
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0",
                      ].join(" ")}
                      style={{
                        transitionDelay: `${500 + i * 220}ms`,
                        transitionTimingFunction: EASE,
                      }}
                    >
                      <p>
                        <span className="text-white/40">$ </span>
                        <span>{line.cmd}</span>
                      </p>
                      <p className="text-white/60">{line.out}</p>
                    </div>
                  ))}

                  <p
                    aria-hidden="true"
                    className={[
                      "transition-opacity duration-700 motion-reduce:transition-none",
                      seen ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                    style={{
                      transitionDelay: `${500 + TERMINAL.length * 220}ms`,
                    }}
                  >
                    <span className="text-white/40">$ </span>
                    <span className="about-cursor inline-block h-[1.1em] w-2 translate-y-[3px] bg-white/80" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center">
          <p
            {...reveal(100)}
            className={`${reveal(100).className} text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
          >
            About
          </p>

          <h2
            {...reveal(200)}
            className={`${reveal(200).className} mt-5 max-w-2xl text-[clamp(2rem,5.2vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.05em]`}
          >
            {HEADING}
          </h2>

          <div ref={textRef} className="mt-12 max-w-2xl space-y-7 sm:mt-16">
            {PARAGRAPHS.map((_, pi) => (
              <p
                key={pi}
                className="text-xl leading-[1.5] tracking-[-0.02em] sm:text-[1.65rem] sm:leading-[1.45]"
              >
                {words
                  .filter((x) => x.pi === pi)
                  .map((x) => {
                    const i = wordIndex++;
                    const on = i < lit;
                    return (
                      <span
                        key={i}
                        className={[
                          "transition-colors duration-300 motion-reduce:transition-none",
                          on
                            ? dark
                              ? "text-white"
                              : "text-neutral-950"
                            : dark
                              ? "text-white/40"
                              : "text-neutral-300",
                        ].join(" ")}
                      >
                        {x.w}{" "}
                      </span>
                    );
                  })}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
