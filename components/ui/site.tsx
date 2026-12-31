"use client";

import { useRef, type ReactNode } from "react";

export const EASE = "cubic-bezier(0.22,1,0.36,1)";

export const EMAIL = "hello@princechaurasiya.in";

// Social profiles
export const SOCIALS: {
  label: string;
  href: string;
  icon: ReactNode;
}[] = [
  {
    label: "GitHub",
    href: "https://github.com/prince12626",
    icon: (
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/merndev-prince-chaurasiya",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/devprincechaurasiyaa",
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    label: "X",
    href: "https://x.com/prince126261",
    icon: (
      <>
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </>
    ),
  },
];

export function Social({
  label,
  href,
  icon,
  dark,
  small = false,
}: {
  label: string;
  href: string;
  icon: ReactNode;
  dark: boolean;
  small?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.25;

    el.style.transform = `translate(${x}px, ${y}px) scale(1.08)`;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate(0,0) scale(1)";
    }
  };

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={[
        "group relative grid place-items-center rounded-full border outline-none backdrop-blur-2xl",
        "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
        small ? "size-11" : "size-14",
        dark
          ? "border-white/10 bg-white/[0.05] text-white/80 hover:bg-white hover:text-black"
          : "border-black/[0.08] bg-white/70 text-neutral-700 hover:bg-neutral-950 hover:text-white",
      ].join(" ")}
      style={{
        transition: `transform 450ms ${EASE}, background-color 300ms, color 300ms`,
      }}
    >
      <svg
        width={small ? 18 : 20}
        height={small ? 18 : 20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {icon}
      </svg>

      <span
        className={[
          "pointer-events-none absolute -top-9 rounded-full px-3 py-1 text-[11px] font-medium opacity-0",
          "translate-y-1 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100",
          dark ? "bg-white text-black" : "bg-neutral-950 text-white",
        ].join(" ")}
      >
        {label}
      </span>
    </a>
  );
}
