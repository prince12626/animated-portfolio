"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggle } = useTheme();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Scroll state
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section detection
  useEffect(() => {
    const elements = links
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = links.findIndex(
              (link) => link.href === `#${entry.target.id}`,
            );
            if (index !== -1) setActive(index);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Sliding pill position
  const target = hovered ?? active;

  useEffect(() => {
    const el = linkRefs.current[target];
    if (el) {
      setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    }
  }, [target]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <nav
        aria-label="Main navigation"
        className={[
          "relative isolate flex w-full items-center justify-between",
          "box-border overflow-hidden rounded-full border p-2",
          "backdrop-blur-2xl backdrop-saturate-[1.8]",
          "transition-[max-width,height,background-color,border-color,box-shadow] duration-700",
          "motion-reduce:transition-none",
          EASE,
          // scrolled width bumped 250 -> 310 so the bigger name fits
          scrolled ? "h-14 max-w-[310px]" : "h-16 max-w-[940px]",
          dark
            ? [
                "border-white/[0.09] bg-neutral-900/45 text-white",
                "shadow-[0_10px_40px_-8px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.05),inset_0_0_0_1px_rgba(255,255,255,0.02)]",
              ].join(" ")
            : [
                "border-white/70 bg-white/55 text-neutral-950",
                "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.14),0_2px_8px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_0_0_1px_rgba(255,255,255,0.25)]",
              ].join(" "),
        ].join(" ")}
      >
        {/* Soft sheen (very subtle in dark) */}
        <div
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-0 -z-10 rounded-full transition-opacity duration-700",
            dark
              ? "bg-linear-to-b from-white/[0.05] via-transparent to-transparent"
              : "bg-linear-to-b from-white/40 via-white/5 to-transparent",
          ].join(" ")}
        />

        {/* Thin top edge light */}
        <div
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-x-8 top-0 -z-10 h-px",
            dark
              ? "bg-linear-to-r from-transparent via-white/20 to-transparent"
              : "bg-linear-to-r from-transparent via-white to-transparent",
          ].join(" ")}
        />

        {/* Identity */}
        <a
          href="#home"
          aria-label="Prince Chaurasiya — Home"
          className="relative z-10 flex shrink-0 items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-neutral-500/60"
        >
          <span
            className={[
              "relative isolate grid shrink-0 place-items-center overflow-hidden rounded-full border",
              "transition-[width,height,background-color,border-color] duration-700",
              "motion-reduce:transition-none",
              EASE,
              scrolled ? "size-10" : "size-12",
              dark
                ? "border-white/15 bg-white/10"
                : "border-white/90 bg-neutral-100 shadow-[0_2px_12px_rgba(0,0,0,0.10),inset_0_1px_3px_white]",
            ].join(" ")}
          >
            {/* Initials badge (replaces the photo) */}
            <span className="text-sm font-medium tracking-tight">PC</span>
          </span>

          <span
            className={[
              "whitespace-nowrap font-medium tracking-[-0.04em] serif",
              "transition-[font-size,opacity] duration-500",
              "motion-reduce:transition-none",
              EASE,
              scrolled
                ? "pr-1 text-[20px] opacity-100"
                : "text-[17px] opacity-100 sm:text-[19px]",
            ].join(" ")}
          >
            Prince Chaurasiya
          </span>
        </a>

        {/* Navigation links (smooth collapse via grid) */}
        <div
          aria-hidden={scrolled}
          className={[
            "relative z-10 grid transition-[grid-template-columns,opacity,margin] duration-700",
            "motion-reduce:transition-none",
            EASE,
            scrolled
              ? "pointer-events-none ml-0 mr-0 grid-cols-[0fr] opacity-0"
              : "ml-auto mr-3 grid-cols-[1fr] opacity-100 sm:mr-5",
          ].join(" ")}
        >
          <div className="min-w-0 overflow-hidden">
            <div
              className="relative flex items-center gap-1 sm:gap-2"
              onMouseLeave={() => setHovered(null)}
            >
              {/* Sliding pill */}
              <span
                aria-hidden="true"
                className={[
                  "pointer-events-none absolute inset-y-0 rounded-full",
                  "transition-[left,width,opacity,background-color] duration-500",
                  "motion-reduce:transition-none",
                  EASE,
                  pill.ready ? "opacity-100" : "opacity-0",
                  dark ? "bg-white/10" : "bg-black/[0.055]",
                ].join(" ")}
                style={{ left: pill.left, width: pill.width }}
              />

              {links.map((link, index) => (
                <a
                  key={link.label}
                  ref={(el) => {
                    linkRefs.current[index] = el;
                  }}
                  href={link.href}
                  tabIndex={scrolled ? -1 : 0}
                  onMouseEnter={() => setHovered(index)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setActive(index)}
                  className={[
                    "group relative z-10 flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2",
                    "text-[13px] outline-none transition-colors duration-300 sm:px-4 sm:text-sm",
                    "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
                    dark
                      ? index === active
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                      : index === active
                        ? "text-neutral-950"
                        : "text-neutral-500 hover:text-black",
                  ].join(" ")}
                >
                  {link.label}
                  {link.label === "Contact" && (
                    <ArrowUpRight
                      size={13}
                      className="-ml-1 w-0 translate-y-0.5 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-[13px] group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          title={dark ? "Light mode" : "Dark mode"}
          className={[
            "relative z-10 grid shrink-0 place-items-center overflow-hidden rounded-full border outline-none",
            "transition-[width,height,background-color,border-color,transform] duration-700",
            "hover:scale-105 active:scale-95 motion-reduce:transition-none",
            "focus-visible:ring-2 focus-visible:ring-neutral-500/60",
            EASE,
            scrolled ? "size-10" : "size-12",
            dark
              ? "border-white/[0.12] bg-white/[0.07] text-white hover:bg-white/[0.12]"
              : "border-white/80 bg-white/55 text-neutral-900 shadow-[0_2px_10px_rgba(0,0,0,0.06),inset_0_1px_2px_white] hover:bg-white/90",
          ].join(" ")}
        >
          <Sun
            size={19}
            strokeWidth={1.7}
            className={[
              "absolute transition-all duration-500",
              EASE,
              dark
                ? "rotate-90 scale-50 opacity-0"
                : "rotate-0 scale-100 opacity-100",
            ].join(" ")}
          />
          <Moon
            size={18}
            strokeWidth={1.7}
            className={[
              "absolute transition-all duration-500",
              EASE,
              dark
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0",
            ].join(" ")}
          />
        </button>
      </nav>
    </header>
  );
}
