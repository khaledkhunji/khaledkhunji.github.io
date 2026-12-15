import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import type { Logo } from "../../data/cv";

export const fontLinks = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;300;400;500;600&family=Instrument+Serif:ital@0;1&family=Noto+Naskh+Arabic:wght@500&display=swap",
  },
];

export const chapters: [string, string][] = [
  ["who", "Who I Am"],
  ["start", "Where It All Started"],
  ["academic", "My Academic Journey"],
  ["leadership", "Leadership & Initiative"],
  ["capabilities", "Capabilities"],
  ["exposure", "Professional Exposure"],
  ["milestones", "Milestones & Achievements"],
  ["credentials", "My Credentials"],
  ["beyond", "Beyond Academics"],
  ["next", "The Next Chapter"],
];

export function Arrow({ dir = "right" }: { dir?: "right" | "left" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LogoMark({ logo }: { logo: Logo }) {
  return logo.src ? <img src={logo.src} alt={logo.name} loading="lazy" /> : <span className="kk-word">{logo.name}</span>;
}

export function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Inertia smooth scrolling for mouse/trackpad; touch devices keep native scrolling.
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
      const loop = (t: number) => {
        lenis!.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    // Progress bar driven by transform (no React re-render per frame).
    let pr = 0;
    const on = () => {
      cancelAnimationFrame(pr);
      pr = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.current?.style.setProperty("transform", `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    // Reveal-on-scroll for content blocks below the fold.
    let io: IntersectionObserver | null = null;
    if (!reduce) {
      const sel = ".kk-band h2,.kk-band .kk-lead,.kk-cap-intro,.kk-cap-col,.kk-direction,.kk-pane,.kk-ms,.kk-cert,.kk-cfa,.kk-int,.kk-stat,.kk-roles,.kk-contact,.kk-fact,.kk-dlede,.kk-dbody>p,.kk-hl,.kk-media video,.kk-gallery img,.kk-wall-tile,.kk-dlogos>*";
      const els = Array.from(document.querySelectorAll<HTMLElement>(sel));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("in");
            io!.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      const vh = window.innerHeight;
      const seen = new Map<Element, number>();
      for (const el of els) {
        if (el.getBoundingClientRect().top < vh * 0.92) continue;
        const parent = el.parentElement!;
        const i = seen.get(parent) ?? 0;
        seen.set(parent, i + 1);
        el.style.setProperty("--rd", `${Math.min(i, 5) * 70}ms`);
        el.classList.add("kk-rv");
        io.observe(el);
      }
    }
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pr);
      lenis?.destroy();
      io?.disconnect();
      window.removeEventListener("scroll", on);
    };
  }, []);
  return <div className="kk-prog" ref={bar} />;
}

export function Nav({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    if (!home) return;
    const on = () => {
      let c = 0;
      chapters.forEach(([id], i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) c = i;
      });
      setCur(c);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("keydown", esc);
    };
  }, [home]);
  return (
    <>
      <nav className="kk-nav" aria-label="Chapters">
        <button className="kk-nav-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        {home && <span className="kk-nav-chap">{String(cur + 1).padStart(2, "0")} · {chapters[cur][1]}</span>}
        <Link to="/" hash="next" className="kk-nav-contact" onClick={() => setOpen(false)}>
          Contact <Arrow />
        </Link>
      </nav>
      <div className={`kk-menu${open ? " on" : ""}`} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        <ol>
          {chapters.map(([id, label], i) => (
            <li key={id}>
              <Link to="/" hash={id} onClick={() => setOpen(false)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {label}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

export function LogoPanel({ logos, name, className = "kk-lpanel" }: { logos?: string[]; name: string; className?: string }) {
  return (
    <div className={className}>
      {logos && logos.length > 0 ? (
        logos.map((l) => <img key={l} src={l} alt={name} />)
      ) : (
        <span className="kk-lpanel-word">{name}</span>
      )}
    </div>
  );
}
