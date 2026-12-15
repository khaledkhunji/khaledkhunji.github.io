import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { beyond, capabilities, certificates, milestones, nextRoles, person, stats, type Milestone } from "../data/cv";
import { Arrow, LogoPanel, Nav, Progress, fontLinks } from "../components/cv/shared";

export const Route = createFileRoute("/")({
  head: () => ({ links: fontLinks }),
  component: Home,
});

const bySlug = (s: string) => milestones.find((m) => m.slug === s) as Milestone;
const leadership = ["advantage", "injaz-company-program", "student-council-president", "tradequest-bahrain"].map(bySlug);
const exposureTabs: Record<string, string[]> = {
  Entrepreneurship: ["advantage", "startup-weekend"],
  Competitions: ["tradequest-bahrain", "ryla-first-place", "bahrain-chamber-first-place"],
  Programmes: ["injaz-company-program", "startup-weekend"],
};
const road = [
  { y: "May 2023", t: "Al Hekma International School", d: "Graduated with honors and a 95.6 GPA; Honor Roll medal.", chips: ["95.6 GPA", "Honors"] },
  { y: "2023", t: "Ministry of Education scholarship", d: "Awarded the scholarship that funds my university journey." },
  { y: "Foundation year", t: "BIBF Foundation Programme", d: "Elected Student Council President." },
  { y: "Degree", t: "BSc Economics and Management", d: "University of London, academic direction from LSE.", chips: ["Microeconomics", "Macroeconomics", "Industrial Economics", "Statistics"] },
  { y: "In preparation", t: "CFA Level I", d: "Finance, investments and financial markets, alongside the degree." },
  { y: "2027", t: "Graduation and the next chapter", d: "Wealth management, private banking, investment and advisory." },
];
function Counter({ n, dec = 0 }: { n: number; dec?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(n);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let done = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1200);
        setV(Number((n * (1 - Math.pow(1 - k, 3))).toFixed(dec)));
        if (k < 1) requestAnimationFrame(step);
      };
      setV(0);
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);
  return <strong ref={ref}>{v.toFixed(dec)}</strong>;
}

function Home() {
  const [lead, setLead] = useState(0);
  const [step, setStep] = useState(0);
  const [tab, setTab] = useState("Entrepreneurship");
  const [cat, setCat] = useState("All");
  const [cert, setCert] = useState<number | null>(null);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setCert(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const tl = useRef<HTMLDivElement>(null);
  const tcard = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-p]"));
    const tick = () => {
      const vh = window.innerHeight;
      for (const s of secs) {
        const r = s.getBoundingClientRect();
        const span = Math.max(r.height - vh, vh * 0.6);
        let p = s.dataset.p === "hero" ? -r.top / vh : -r.top / span;
        p = Math.min(1, Math.max(0, p));
        s.style.setProperty("--p", p.toFixed(4));
        if (s.id === "academic") setStep(Math.min(road.length - 1, Math.floor(p * road.length * 0.999)));
        if (s.id === "leadership") {
          const t = p * leadership.length;
          const i = Math.min(leadership.length - 1, Math.floor(t * 0.999));
          setLead(i);
          tcard.current?.style.setProperty("--q", (t - i).toFixed(3));
        }
      }
    };
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const crestFace = Math.min(2, Math.floor((step / road.length) * 3));
  const cats = ["All", ...Array.from(new Set(milestones.map((m) => m.category)))];
  const shown = milestones.filter((m) => cat === "All" || m.category === cat);
  const scrollTl = (d: number) => tl.current?.scrollBy({ left: d * 382, behavior: "smooth" });
  const L = leadership[lead];

  return (
    <div className="kk">
      <Progress />
      <Nav />

      <header className="kk-hero" id="who" data-p="hero">
        <div className="kk-glow" />
        <div className="kk-wrap kk-hero-grid">
          <div>
            <div className="kk-chap"><b>Chapter 01</b> Who I Am</div>
            <h1 className="kk-name"><span>{person.first}</span><span>{person.last}</span></h1>
            <p className="kk-ar" lang="ar">{person.arabic}</p>
            <p className="kk-badge"><span>{person.scholarship}</span><span>{person.schoolGpa} school GPA</span><span>Graduated with honors</span></p>
            <p style={{ fontSize: "clamp(17px,1.5vw,20px)", color: "#333", maxWidth: "46ch" }}>{person.summary}</p>
            <a className="kk-cv-btn" href="/assets/cv/Khaled-Khunji-CV.pdf" download="Khaled Khunji - CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
            <div className="kk-hero-meta">
              <span>Degree · <b>{person.degree}</b></span>
              <span>Study · <b>{person.university}</b></span>
              <span>Based in · <b>{person.location}</b></span>
              <span>Graduating · <b>2027</b></span>
            </div>
          </div>
          <figure className="kk-plate" style={{ margin: 0 }}>
            <img src={person.portrait} alt={person.full} />
            <figcaption>Founder, Advantage</figcaption>
          </figure>
        </div>
        <div className="kk-cue">Scroll to begin the story ↓</div>
      </header>

      <div className="kk-wrap">
        <div className="kk-stats">
          {stats.map((s) => (
            <div className="kk-stat" key={s.label}><Counter n={s.n} dec={s.dec} /><span>{s.label}</span></div>
          ))}
        </div>
      </div>

      <section className="kk-origin" id="start" data-p="1">
        <div className="kk-origin-bg"><img src="/assets/img/courtyard.jpg" alt="" /></div>
        <div className="kk-wrap">
          <div className="kk-glass">
            <div className="kk-chap"><b>Chapter 02</b> Where It All Started</div>
            <h2>Where it all <span className="kk-it">started</span></h2>
            <p>My interest in business, leadership and entrepreneurship began at Al Hekma International School. I joined competitions and business programmes that let me face real-world business challenges early, and graduated in May 2023 with a 95.6 GPA and honors.</p>
            <ul className="kk-ticks">
              <li><b>Graduation</b>95.6 GPA, honors and the Honor Roll medal</li>
              <li><b>Scholarship</b>Ministry of Education scholarship holder</li>
              <li><b>INJAZ</b>Company Program, twice, as CEO and CRO</li>
              <li><b>TradeQuest</b>Bahrain Bourse investment challenge, twice</li>
            </ul>
            <Link to="/milestones/$slug" params={{ slug: "al-hekma-international-school" }} className="kk-story">Read the full story <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="kk-acad" id="academic" data-p="1">
        <div className="kk-acad-stick">
          <div className="kk-wrap kk-acad-grid">
            <div className="kk-crest">
              <figure className={`kk-face${crestFace === 0 ? " on" : ""}${crestFace > 0 ? " gone" : ""}`} style={{ margin: 0 }}>
                <div className="kk-medal"><img src="/assets/logos/alhekma.png" alt="Al Hekma International School" /></div><figcaption>Al Hekma International School</figcaption>
              </figure>
              <figure className={`kk-face${crestFace === 1 ? " on" : ""}${crestFace > 1 ? " gone" : ""}`} style={{ margin: 0 }}>
                <div className="kk-medal"><img src="/assets/logos/lse.png" alt="London School of Economics" /></div><figcaption>University of London · LSE · BIBF</figcaption>
              </figure>
              <figure className={`kk-face${crestFace === 2 ? " on" : ""}`} style={{ margin: 0 }}>
                <div className="kk-medal"><img src="/assets/logos/cfa-stack.png" alt="CFA Institute" /></div><figcaption>CFA Level I, in preparation · The professional ahead</figcaption>
              </figure>
            </div>
            <div>
              <div className="kk-chap"><b>Chapter 03</b> My Academic Journey</div>
              <h2 style={{ fontSize: "clamp(30px,3.6vw,48px)" }}>From classroom <span className="kk-it">to</span> career</h2>
              <div className="kk-road">
                <div className="kk-road-fill" style={{ ["--p" as string]: road.length > 1 ? step / (road.length - 1) : 0 }} />
                {road.map((r, i) => (
                  <div className={`kk-stop${i <= step ? " on" : ""}`} key={r.t}>
                    <small>{r.y}</small>
                    <h3 style={{ fontSize: 18 }}>{r.t}</h3>
                    <p>{r.d}</p>
                    {r.chips && <div className="kk-chips">{r.chips.map((c) => <span key={c}>{c}</span>)}</div>}
                  </div>
                ))}
              </div>
              <Link to="/milestones/$slug" params={{ slug: "economics-and-management" }} className="kk-degree-link">Inside my degree <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="kk-lead-s" id="leadership" data-p="1">
        <div className="kk-lead-stick">
          <div className="kk-giant l">Leadership</div>
          <div className="kk-giant r">Initiative</div>
          <div className="kk-tilt">
            <div className="kk-chap" style={{ justifyContent: "center" }}><b>Chapter 04</b> Leadership &amp; Initiative</div>
            <Link ref={tcard} to="/milestones/$slug" params={{ slug: L.slug }} className="kk-tcard">
              <LogoPanel logos={L.cardLogos} name={L.title} className="kk-tcard-img kk-lpanel" />
              <div className="kk-tcard-body">
                <div className="kk-tcard-role">{L.role}</div>
                <h3>{L.title}</h3>
                <p>{L.lede}</p>
                <span className="kk-tcard-more">Open this chapter <Arrow /></span>
              </div>
            </Link>
          </div>
          <div className="kk-dots">{leadership.map((m, i) => <i key={m.slug} className={i === lead ? "on" : ""} />)}</div>
        </div>
      </section>

      <section className="kk-band kk-cap" id="capabilities">
        <div className="kk-wrap">
          <div className="kk-chap"><b>Chapter 05</b> Capabilities</div>
          <h2>Finance, investment <span className="kk-it">&amp;</span> client relationships</h2>
          <p className="kk-cap-intro">{capabilities.intro}</p>
          <div className="kk-cap-grid">
            <article className="kk-cap-col">
              <small>Financial knowledge and competencies</small>
              <p>{capabilities.financeText}</p>
              <ol>{capabilities.finance.map((f, i) => <li key={f}><span>{String(i + 1).padStart(2, "0")}</span>{f}</li>)}</ol>
            </article>
            <article className="kk-cap-col dark">
              <small>Client relationship management</small>
              <p>{capabilities.clientText}</p>
              <ol>{capabilities.client.map((f, i) => <li key={f}><span>{String(i + 1).padStart(2, "0")}</span>{f}</li>)}</ol>
            </article>
          </div>
          <div className="kk-direction">
            <small>Career direction</small>
            <p>{capabilities.direction}</p>
            <div className="kk-direction-roles">{["Wealth management", "Private banking", "Investment management", "Financial advisory"].map((r) => <span key={r}>{r}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="kk-expo kk-band" id="exposure">
        <div className="kk-expo-bg"><img src="/assets/img/skyline.jpg" alt="" /></div>
        <div className="kk-wrap">
          <div className="kk-chap"><b>Chapter 06</b> Professional Exposure</div>
          <h2>What I learned, <span className="kk-it">built</span> &amp; delivered</h2>
          <p className="kk-lead" style={{ marginBottom: 34 }}>The agency I founded, investment challenges, competitions and startup programmes. Open any one for the full story.</p>
          <div className="kk-pane">
            <div className="kk-tabs" role="tablist">
              {Object.keys(exposureTabs).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} className="kk-tab" onClick={() => setTab(k)}>{k}</button>
              ))}
            </div>
            {exposureTabs[tab].map(bySlug).map((m) => (
              <Link key={m.slug} to="/milestones/$slug" params={{ slug: m.slug }} className="kk-row">
                <div className="kk-row-head"><LogoPanel logos={m.cardLogos} name={m.title} className="kk-row-logo" /><div><small>{m.role ?? m.category}</small><h3 style={{ margin: 0 }}>{m.title}</h3></div></div>
                <p>{m.lede}</p>
                <span className="kk-row-arrow"><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-band" id="milestones">
        <div className="kk-wrap">
          <div className="kk-chap"><b>Chapter 07</b> Milestones &amp; Achievements</div>
          <h2>Milestones</h2>
          <p className="kk-lead">Every milestone opens into its own chapter.</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "center", margin: "18px 0 8px" }}>
            <div className="kk-filters">
              {cats.map((c) => <button key={c} className="kk-filter" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
            </div>
            <div className="kk-arrows">
              <button className="kk-arrow" aria-label="Previous milestones" onClick={() => scrollTl(-1)}><Arrow dir="left" /></button>
              <button className="kk-arrow" aria-label="Next milestones" onClick={() => scrollTl(1)}><Arrow /></button>
            </div>
          </div>
          <div className="kk-tl" ref={tl}>
            {shown.map((m) => (
              <Link key={m.slug} to="/milestones/$slug" params={{ slug: m.slug }} className="kk-ms">
                <LogoPanel logos={m.cardLogos} name={m.title} className="kk-ms-img kk-lpanel" />
                <span className="kk-ms-tag">{m.when ?? m.category}</span>
                <div className="kk-ms-body">
                  <small>{m.org}</small>
                  <h3>{m.title}</h3>
                  <div className="kk-ms-open">Open chapter <Arrow /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-band" id="credentials" style={{ background: "var(--kk-card)" }}>
        <div className="kk-wrap">
          <div className="kk-chap"><b>Chapter 08</b> My Credentials</div>
          <h2>Credentials library</h2>
          <p className="kk-lead">Every certificate and award on record. Select one to view it in full.</p>
          <div className="kk-lib">
            {certificates.map((c, i) => (
              <button className="kk-cert" key={c.file} onClick={() => setCert(i)}>
                <div className="kk-cert-img"><img src={`/assets/cert/${c.file}.jpg`} alt={c.title} loading="lazy" /></div>
                <h3>{c.title}</h3><small>{c.issuer} · {c.date}</small>
              </button>
            ))}
          </div>
          <div className="kk-cfa">
            <img className="kk-cfa-logo" src="/assets/logos/cfa.png" alt="CFA Institute" />
            <p><b style={{ color: "#fff" }}>Professional development · CFA Level I, in preparation.</b> Studying alongside my degree to strengthen my knowledge of finance, investments and financial markets.</p>
          </div>
        </div>
      </section>

      <section className="kk-band" id="beyond">
        <div className="kk-wrap">
          <div className="kk-chap"><b>Chapter 09</b> Beyond Academics</div>
          <h2>Discipline beyond <span className="kk-it">the classroom</span></h2>
          <div className="kk-beyond">
            {beyond.map((b) => (
              <article className="kk-int" key={b.title}>
                <img src={b.image} alt="" loading="lazy" />
                <div><small>{b.quality}</small><h3>{b.title}</h3><p>{b.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kk-band" id="next" style={{ paddingTop: 40 }}>
        <div className="kk-wrap">
          <div className="kk-chap"><b>Chapter 10</b> The Next Chapter</div>
          <h2>The next <span className="kk-it">chapter</span></h2>
          <h3 style={{ marginTop: 20 }}>Opportunities I am pursuing across Bahrain and the GCC</h3>
          <div className="kk-roles">{nextRoles.map((r) => <span key={r}>{r}</span>)}</div>
          <div className="kk-contact">
            <p className="kk-big">Let's talk about <span className="kk-it">what's next.</span></p>
            <div className="kk-clist">
              <a className="kk-clink" href="/assets/cv/Khaled-Khunji-CV.pdf" download="Khaled Khunji - CV.pdf"><small>Curriculum vitae</small><span>Download CV (PDF) ↓</span></a>
              <a className="kk-clink" href={`mailto:${person.email}`}><small>Email</small><span>{person.email}</span></a>
              <a className="kk-clink" href={person.phoneHref}><small>Phone</small><span>{person.phone}</span></a>
              <a className="kk-clink" href={person.whatsapp} target="_blank" rel="noopener noreferrer"><small>WhatsApp</small><span>Message me ↗</span></a>
              <a className="kk-clink" href={person.instagram} target="_blank" rel="noopener noreferrer"><small>Instagram</small><span>@kkhunji ↗</span></a>
              <a className="kk-clink" href={person.advantageInstagram} target="_blank" rel="noopener noreferrer"><small>Advantage</small><span>@advantage.bh ↗</span></a>
              <Link className="kk-clink" to="/milestones/$slug" params={{ slug: "advantage" }}><small>The agency I founded</small><span>Advantage →</span></Link>
            </div>
          </div>
        </div>
      </section>
      {cert !== null && (
        <div className="kk-lightbox" role="dialog" aria-modal="true" aria-label={certificates[cert].title} onClick={(e) => e.target === e.currentTarget && setCert(null)}>
          <figure>
            <img src={`/assets/cert/${certificates[cert].file}.jpg`} alt={certificates[cert].title} />
            <figcaption>
              <div><b>{certificates[cert].title}</b><small>{certificates[cert].issuer} · {certificates[cert].date}</small></div>
              <div className="kk-lb-actions">
                <button className="kk-lb-nav" aria-label="Previous certificate" onClick={() => setCert((cert + certificates.length - 1) % certificates.length)}><Arrow dir="left" /></button>
                <button className="kk-lb-nav" aria-label="Next certificate" onClick={() => setCert((cert + 1) % certificates.length)}><Arrow /></button>
                <a className="kk-lb-dl" href={`/assets/cert/${certificates[cert].file}.jpg`} download={`Khaled Khunji - ${certificates[cert].title}.jpg`}>Download</a>
                <button className="kk-lb-close" onClick={() => setCert(null)}>Close</button>
              </div>
            </figcaption>
          </figure>
        </div>
      )}
      <footer className="kk-foot"><div className="kk-wrap">© 2026 · {person.full} · Kingdom of Bahrain</div></footer>
    </div>
  );
}
