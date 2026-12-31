"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";
import { EASE, EMAIL, SOCIALS, Social } from "@/components/ui/site";

export default function Contact() {
  const { dark } = useTheme();

  const sectionRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Fallback: purane browsers / insecure context
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const muted = dark ? "text-white/55" : "text-neutral-500";

  const reveal = (delay: number, extra = "") => ({
    className: [
      "transition-all duration-1000 motion-reduce:transition-none",
      seen
        ? "translate-y-0 opacity-100 blur-0"
        : "translate-y-6 opacity-0 blur-sm",
      extra,
    ].join(" "),
    style: { transitionDelay: `${delay}ms`, transitionTimingFunction: EASE },
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={[
        "relative isolate overflow-hidden px-5 pb-24 pt-24 transition-colors duration-700 sm:px-6 sm:pb-32 sm:pt-36",
        dark ? "bg-black text-white" : "bg-white text-neutral-950",
      ].join(" ")}
    >
      {/* Soft spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: dark
            ? "radial-gradient(ellipse 60% 45% at 50% 40%, rgba(255,255,255,0.07), transparent 70%)"
            : "radial-gradient(ellipse 60% 45% at 50% 40%, rgba(0,0,0,0.045), transparent 70%)",
        }}
      />

      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <p
          {...reveal(0)}
          className={`${reveal(0).className} text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
        >
          Contact
        </p>

        <h2
          {...reveal(120)}
          className={`${reveal(120).className} mt-5 text-[clamp(2.6rem,9vw,6rem)] font-medium leading-[0.98] tracking-[-0.055em]`}
        >
          Want to talk?
        </h2>

        <p
          {...reveal(240)}
          className={`${reveal(240).className} mt-5 max-w-md text-[15px] leading-relaxed sm:text-lg ${muted}`}
        >
          For projects, freelance work, or collaborations — reach out directly.
        </p>

        {/* Email */}
        <a
          href={`mailto:${EMAIL}`}
          aria-label={`Email ${EMAIL}`}
          {...reveal(360)}
          className={`${reveal(360).className} group mt-14 inline-flex max-w-full items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-neutral-500/60 sm:gap-5`}
        >
          <span
            aria-hidden="true"
            className="flex max-w-full flex-wrap justify-center text-[clamp(1.35rem,5.6vw,3.6rem)] font-medium leading-[1.15] tracking-[-0.04em]"
          >
            {EMAIL.split("").map((ch: string, i: number) => (
              <span
                key={i}
                className="relative inline-block overflow-hidden align-bottom"
                style={{ height: "1.15em" }}
              >
                <span
                  className="block transition-transform duration-500 group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none"
                  style={{
                    transitionDelay: `${i * 14}ms`,
                    transitionTimingFunction: EASE,
                  }}
                >
                  {ch}
                </span>
                <span
                  className="absolute left-0 top-full block transition-transform duration-500 group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none"
                  style={{
                    transitionDelay: `${i * 14}ms`,
                    transitionTimingFunction: EASE,
                    color: dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.4)",
                  }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>

          <span
            aria-hidden="true"
            className={[
              "grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:rotate-45 sm:size-12",
              dark ? "bg-white text-black" : "bg-neutral-950 text-white",
            ].join(" ")}
          >
            <ArrowUpRight size={20} />
          </span>
        </a>

        {/* Copy */}
        <div {...reveal(480, "mt-7")}>
          <button
            type="button"
            onClick={copy}
            className={[
              "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium outline-none backdrop-blur-xl",
              "transition-all duration-300 hover:scale-[1.04] active:scale-95",
              "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
              dark
                ? "border-white/15 bg-white/[0.06] hover:bg-white/[0.12]"
                : "border-black/10 bg-white/60 hover:bg-white/90",
            ].join(" ")}
          >
            <span className="relative grid size-4 place-items-center">
              <Copy
                size={15}
                className={`absolute transition-all duration-300 ${copied ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
              />
              <Check
                size={16}
                strokeWidth={2.5}
                className={`absolute transition-all duration-300 ${copied ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
              />
            </span>
            {copied ? "Copied" : "Copy email"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>

        {/* Socials */}
        <div {...reveal(600, "mt-16 flex flex-col items-center gap-5")}>
          <p
            className={`text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
          >
            Find me online
          </p>
          <div className="flex items-center gap-3 sm:gap-4">
            {SOCIALS.map((s) => (
              <Social key={s.label} {...s} dark={dark} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
