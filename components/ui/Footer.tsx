"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";

const EASE = "cubic-bezier(0.22,1,0.36,1)";

// ---- Sab data yahin hardcoded hai. Placeholders ko apne real links se badal do ----
const NAME = "Prince Chaurasiya";
const BLURB =
  "Full-stack developer building products end to end, from the interface to the server it runs on.";
const EMAIL = "hello@princechaurasiya.in"; // placeholder: apna real email daalo

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

type Social = { label: string; href: string; icon: React.ReactNode };

const SOCIALS: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/prince12626", // placeholder
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="currentColor"
        className="bi bi-github"
        viewBox="0 0 16 16"
      >
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/merndev-prince-chaurasiya", // placeholder
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/prince126261", // placeholder
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: <Mail size={16} strokeWidth={1.8} />,
  },
];
// -------------------------------------------------------------------------------

export default function Footer() {
  const { dark } = useTheme();

  const ref = useRef<HTMLElement>(null);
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
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const muted = dark ? "text-white/55" : "text-neutral-500";
  const hairline = dark ? "border-white/10" : "border-black/[0.08]";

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

  const linkCls = [
    "group inline-flex items-center gap-1.5 rounded-md text-[15px] outline-none transition-colors duration-300",
    "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
    dark
      ? "text-white/60 hover:text-white"
      : "text-neutral-500 hover:text-black",
  ].join(" ");

  const arrow =
    "-ml-1 w-0 translate-y-0.5 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-[13px] group-hover:translate-y-0 group-hover:opacity-100";

  return (
    <footer
      ref={ref}
      className={[
        "relative isolate overflow-hidden border-t px-5 pt-16 transition-colors duration-700 sm:px-6 sm:pt-20",
        hairline,
        dark ? "bg-black text-white" : "bg-white text-neutral-950",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl">
        {/* Top grid */}
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          {/* Brand */}
          <div {...reveal(0)} className={reveal(0).className}>
            <p className="text-xl font-medium tracking-[-0.04em] sm:text-2xl">
              {NAME}
            </p>
            <p className={`mt-3 max-w-sm text-[15px] leading-relaxed ${muted}`}>
              {BLURB}
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className={[
                "group mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium outline-none backdrop-blur-xl",
                "transition-all duration-300 hover:scale-[1.04] active:scale-95",
                "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
                dark
                  ? "border-white/15 bg-white/[0.06] hover:bg-white/[0.12]"
                  : "border-black/10 bg-white/60 hover:bg-white/90",
              ].join(" ")}
            >
              Say hello
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Navigate */}
          <nav
            aria-label="Footer navigation"
            {...reveal(120)}
            className={reveal(120).className}
          >
            <p
              className={`text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
            >
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Elsewhere */}
          <div {...reveal(240)} className={reveal(240).className}>
            <p
              className={`text-[11px] font-medium uppercase tracking-[0.22em] ${muted}`}
            >
              Elsewhere
            </p>
            <ul className="mt-5 space-y-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    {s.icon}
                    {s.label}
                    <ArrowUpRight size={13} className={arrow} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          {...reveal(360)}
          className={`${reveal(360).className} mt-16 flex flex-col-reverse items-start justify-between gap-5 border-t pt-6 sm:flex-row sm:items-center ${hairline}`}
        >
          <p className={`text-[13px] ${muted}`}>
            &copy; {new Date().getFullYear()} {NAME}. Built with Next.js,
            TypeScript and Tailwind.
          </p>

          <button
            type="button"
            onClick={toTop}
            className={[
              "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium outline-none backdrop-blur-xl",
              "transition-all duration-300 hover:scale-[1.04] active:scale-95",
              "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
              dark
                ? "border-white/15 bg-white/[0.06] hover:bg-white/[0.12]"
                : "border-black/10 bg-white/60 hover:bg-white/90",
            ].join(" ")}
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>

      {/* Giant faded wordmark */}
      <div
        aria-hidden="true"
        {...reveal(500)}
        className={`${reveal(500).className} mx-auto mt-10 max-w-6xl select-none overflow-hidden sm:mt-14`}
      >
        <p
          className="-mb-[0.14em] whitespace-nowrap text-[clamp(2.5rem,9.5vw,8rem)] font-medium leading-[0.95] tracking-[-0.06em]"
          style={{
            color: dark ? "rgba(255,255,255,0.92)" : "rgba(10,10,10,0.92)",
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 10%, transparent 92%)",
            maskImage: "linear-gradient(to bottom, #000 10%, transparent 92%)",
          }}
        >
          {NAME}
        </p>
      </div>
    </footer>
  );
}
