"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowUpRight, BookOpen, Globe, LinkIcon, Play, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTheme } from "@/context/ThemeProvider";
import projectsData from "@/data/projects.json";

const EASE = "cubic-bezier(0.22,1,0.36,1)";
const DURATION = 650;

type ProjectLink = { label: string; url: string; kind?: string };

type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status?: string;
  image?: string; // optional: any image URL, falls back to the monogram if empty/broken
  tech: string[];
  highlights?: string[];
  links: ProjectLink[];
  // accent / accentAlt: 6-digit hex (e.g. "#38bdf8")
  theme: { accent: string; accentAlt?: string };
};

const PROJECTS = projectsData as unknown as Project[];

const ICONS: Record<string, LucideIcon> = {
  live: Globe,
  docs: BookOpen,
  video: Play,
};
const iconFor = (kind?: string): LucideIcon => ICONS[kind ?? ""] ?? LinkIcon;

const MAX_TECH_ON_CARD = 3;

// Text colour that stays readable on top of the accent colour
const readableOn = (hex: string) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#000000" : "#ffffff";
};

const monogram = (name: string) =>
  (name.match(/[A-Z]/g) ?? [name[0] ?? "?"]).slice(0, 2).join("");

const themeVars = (p: Project) =>
  ({
    "--accent": p.theme.accent,
    "--glow": `${p.theme.accent}66`,
  }) as CSSProperties;

const wash = (p: Project, dark: boolean) => {
  const a = p.theme.accent;
  const b = p.theme.accentAlt ?? a;
  return `radial-gradient(120% 90% at 0% 0%, ${a}${dark ? "2e" : "24"} 0%, transparent 60%), radial-gradient(100% 80% at 100% 100%, ${b}${dark ? "22" : "1a"} 0%, transparent 55%)`;
};

const offsetFrom = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return {
    dx: r.left + r.width / 2 - window.innerWidth / 2,
    dy: r.top + r.height / 2 - window.innerHeight / 2,
  };
};

export default function Projects() {
  const { dark } = useTheme();

  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [origin, setOrigin] = useState({ dx: 0, dy: 0 });

  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  };

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const open = (index: number) => {
    const el = cardRefs.current[index];
    if (!el || active !== null) return;

    clearTimers();
    setOrigin(offsetFrom(el));
    setActive(index);
    setExpanded(false);

    // Do frames ke baad expand, taaki browser pehle starting position paint kar le
    requestAnimationFrame(() => requestAnimationFrame(() => setExpanded(true)));
  };

  const close = useCallback(() => {
    if (active === null) return;
    clearTimers();

    const el = cardRefs.current[active];
    if (el) setOrigin(offsetFrom(el));
    setExpanded(false);

    later(() => {
      setActive(null);
      el?.focus({ preventScroll: true });
    }, DURATION);
  }, [active]);

  // Esc se close + body scroll lock
  useEffect(() => {
    if (active === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close]);

  useEffect(() => {
    if (expanded) closeRef.current?.focus({ preventScroll: true });
  }, [expanded]);

  useEffect(() => () => clearTimers(), []);

  const muted = dark ? "text-white/55" : "text-neutral-500";
  const chip = dark
    ? "border-white/10 bg-white/[0.05] text-white/70"
    : "border-black/[0.08] bg-black/[0.03] text-neutral-600";
  const project = active !== null ? PROJECTS[active] : null;

  return (
    <section
      id="projects"
      className={[
        "relative px-5 py-24 transition-colors duration-700 sm:px-6 sm:py-32",
        dark ? "bg-black text-white" : "bg-white text-neutral-950",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div>
          <h2 className="text-4xl font-medium tracking-[-0.05em] sm:text-6xl">
            <s
              className={[
                "mr-3 decoration-[3px] sm:mr-4",
                dark
                  ? "text-white/35 decoration-white/60"
                  : "text-neutral-400 decoration-neutral-500",
              ].join(" ")}
            >
              Projects
            </s>
            <span>Products</span>
          </h2>
          <p
            className={`mt-4 max-w-md text-[15px] leading-relaxed sm:text-base ${muted}`}
          >
            A few things I&rsquo;ve built. Tap a card for details.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              aria-label={`${p.name}: view details`}
              style={{ ...themeVars(p), backgroundImage: wash(p, dark) }}
              className={[
                "group flex flex-col rounded-[28px] border p-2.5 text-left outline-none backdrop-blur-2xl",
                "transition-all duration-500 hover:-translate-y-1 motion-reduce:transition-none",
                "hover:border-[color:var(--accent)] hover:shadow-[0_24px_60px_-24px_var(--glow)]",
                "focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]",
                dark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-black/[0.07] bg-white/70",
              ].join(" ")}
            >
              {/* Themed cover */}
              <div
                className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px]"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${p.theme.accent}${dark ? "55" : "40"}, ${p.theme.accentAlt ?? p.theme.accent}${dark ? "22" : "1f"})`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center text-5xl font-medium tracking-[-0.06em] transition-transform duration-700 group-hover:scale-105 sm:text-6xl"
                  style={{
                    color: p.theme.accent,
                    textShadow: `0 0 40px ${p.theme.accent}88`,
                  }}
                >
                  {monogram(p.name)}
                </span>
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>

              {/* Brief info */}
              <div className="px-2.5 pb-2.5 pt-4">
                <h3 className="text-lg font-medium tracking-[-0.03em]">
                  {p.name}
                </h3>
                <p
                  className={`mt-1 line-clamp-2 text-sm leading-snug ${muted}`}
                >
                  {p.tagline}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.slice(0, MAX_TECH_ON_CARD).map((t) => (
                      <span
                        key={t}
                        className={`rounded-full border px-2.5 py-1 text-[11px] ${chip}`}
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > MAX_TECH_ON_CARD && (
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11px] ${chip}`}
                      >
                        +{p.tech.length - MAX_TECH_ON_CARD}
                      </span>
                    )}
                  </div>

                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full border shadow-[0_0_16px_-6px_var(--glow)] transition-shadow duration-500 group-hover:shadow-[0_0_26px_-4px_var(--glow)]"
                    style={{
                      borderColor: `${p.theme.accent}66`,
                      backgroundColor: `${p.theme.accent}1a`,
                      color: p.theme.accent,
                    }}
                  >
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Details dialog */}
      {project && (
        <div className="fixed inset-0 z-60 grid place-items-center p-4">
          <div
            onClick={close}
            className={[
              "absolute inset-0 backdrop-blur-xl transition-opacity motion-reduce:transition-none",
              dark ? "bg-black/70" : "bg-white/70",
              expanded ? "opacity-100" : "opacity-0",
            ].join(" ")}
            style={{
              transitionDuration: `${DURATION}ms`,
              transitionTimingFunction: EASE,
            }}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
            className="relative w-full max-w-2xl motion-reduce:transition-none"
            style={{
              ...themeVars(project),
              opacity: expanded ? 1 : 0,
              transform: expanded
                ? "translate(0px, 0px) scale(1)"
                : `translate(${origin.dx}px, ${origin.dy}px) scale(0.5)`,
              transition: `transform ${DURATION}ms ${EASE}, opacity ${Math.round(DURATION * 0.6)}ms ${EASE}`,
            }}
          >
            <div
              className={[
                "relative flex max-h-[calc(100svh-2rem)] flex-col overflow-hidden rounded-[28px] border",
                "shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6),0_0_60px_-30px_var(--glow)]",
                dark
                  ? "border-white/10 bg-neutral-950 text-white"
                  : "border-black/10 bg-white text-neutral-950",
              ].join(" ")}
              style={{ backgroundImage: wash(project, dark) }}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close details"
                className={[
                  "absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border outline-none backdrop-blur-xl",
                  "transition-all duration-300 hover:scale-105 active:scale-95",
                  "focus-visible:ring-2 focus-visible:ring-[color:var(--accent)]",
                  dark
                    ? "border-white/15 bg-white/10 text-white"
                    : "border-black/10 bg-white/80 text-neutral-900",
                ].join(" ")}
              >
                <X size={18} />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8">
                {project.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="mb-6 aspect-[16/9] w-full rounded-[20px] object-cover"
                  />
                )}
                <div className="flex flex-wrap items-center gap-3 pr-12">
                  <h3 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                    {project.name}
                  </h3>
                  {project.status && (
                    <span
                      className="rounded-full border px-3 py-1 text-xs font-medium"
                      style={{
                        borderColor: `${project.theme.accent}66`,
                        backgroundColor: `${project.theme.accent}1a`,
                        color: project.theme.accent,
                      }}
                    >
                      {project.status}
                    </span>
                  )}
                </div>

                <p className={`mt-2 text-base ${muted}`}>{project.tagline}</p>

                <p
                  className={`mt-6 text-[15px] leading-relaxed ${dark ? "text-white/75" : "text-neutral-700"}`}
                >
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-6 space-y-2.5">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className={`flex gap-3 text-[15px] leading-snug ${dark ? "text-white/75" : "text-neutral-700"}`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] size-1.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: project.theme.accent,
                            boxShadow: `0 0 10px ${project.theme.accent}`,
                          }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3 py-1 text-xs ${chip}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links: kitne bhi ho, wrap ho jayenge. Pehla link primary hai */}
                {project.links.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((l, i) => {
                      const Icon = iconFor(l.kind);
                      const primary = i === 0;
                      return (
                        <a
                          key={l.url + l.label}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={[
                            "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium outline-none",
                            "transition-all duration-300 hover:scale-[1.04] active:scale-95",
                            "shadow-[0_0_18px_-6px_var(--glow)] hover:shadow-[0_0_28px_-4px_var(--glow)]",
                            "focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                          ].join(" ")}
                          style={
                            primary
                              ? {
                                  backgroundColor: project.theme.accent,
                                  borderColor: project.theme.accent,
                                  color: readableOn(project.theme.accent),
                                }
                              : {
                                  backgroundColor: `${project.theme.accent}14`,
                                  borderColor: `${project.theme.accent}55`,
                                  color: dark ? "#ffffff" : "#0a0a0a",
                                }
                          }
                        >
                          <Icon size={15} />
                          {l.label}
                          <ArrowUpRight size={14} className="opacity-70" />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
