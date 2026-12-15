import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { milestones, person } from "../data/cv";
import { Arrow, LogoMark, Nav, Progress, fontLinks } from "../components/cv/shared";

export const Route = createFileRoute("/milestones/$slug")({
  loader: ({ params }) => {
    const i = milestones.findIndex((m) => m.slug === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const m = loaderData ? milestones[loaderData.i] : undefined;
    return {
      links: fontLinks,
      meta: m
        ? [
            { title: `${m.title} · ${person.full}` },
            { name: "description", content: m.lede },
            { property: "og:title", content: `${m.title} · ${person.full}` },
            { property: "og:description", content: m.lede },
          ]
        : [],
    };
  },
  component: MilestonePage,
});

function MilestonePage() {
  const { i } = Route.useLoaderData();
  const m = milestones[i];
  const prev = milestones[(i - 1 + milestones.length) % milestones.length];
  const next = milestones[(i + 1) % milestones.length];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [m.slug]);

  return (
    <div className="kk" key={m.slug}>
      <Progress />
      <Link to="/" hash="milestones" className="kk-back"><Arrow dir="left" /> <span className="kk-back-txt">Back to the journey</span></Link>
      <Nav home={false} />

      <header className={`kk-dhero${m.heroImage ? " kk-dhero-collage" : ""}`}>
        <img src={m.heroImage ?? m.image} alt="" />
        <div className="kk-wrap">
          <div className="kk-chap" style={{ color: "rgba(255,255,255,.75)" }}><b>{m.chapter}</b> {m.org}</div>
          {m.heroLogo ? (
            <h1 className="kk-dlogo"><img src={m.heroLogo} alt={m.title} /></h1>
          ) : (
            <h1 className="kk-dtitle">{m.title}</h1>
          )}
          <div className="kk-dmeta">
            <span>{m.category}</span>
            {m.role && <span>{m.role}</span>}
            {m.when && <span>{m.when}</span>}
          </div>
        </div>
      </header>

      <section className="kk-band">
        <div className="kk-wrap">
          {m.facts && (
            <div className="kk-facts">
              {m.facts.map((f) => <div className="kk-fact" key={f.text}><strong>{f.big}</strong><span>{f.text}</span></div>)}
            </div>
          )}
        </div>
        <div className="kk-wrap kk-dgrid">
          <div>
            <p className="kk-dlede">{m.lede}</p>
            <div className="kk-dbody">{m.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
          </div>
          <aside>
            {m.highlights.map((h) => (
              <div className="kk-hl" key={h.label}><small>{h.label}</small><p>{h.text}</p></div>
            ))}
            {m.logos && m.logos.length > 0 && (
              <div className="kk-hl">
                <small>Organisation</small>
                <div className="kk-dlogos">
                  {m.logos.map((l) => <div className="kk-wall-tile" key={l.name}><LogoMark logo={l} /></div>)}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {(m.video || m.gallery) && (
        <section className="kk-band" style={{ paddingTop: 0 }}>
          <div className="kk-wrap">
            <div className="kk-chap"><b>In production</b> Behind the work</div>
            <div className="kk-media">
              {m.video && <video src={m.video.src} poster={m.video.poster} autoPlay muted loop playsInline controls />}
              {m.gallery && <div className="kk-gallery">{m.gallery.map((g) => <img key={g} src={g} alt="On set with Advantage" loading="lazy" />)}</div>}
            </div>
          </div>
        </section>
      )}

      {m.clients && (
        <section className="kk-band kk-clients">
          <div className="kk-wrap">
            <div className="kk-chap"><b>Clients</b> Brands Advantage has worked with</div>
            <h2>Trusted by <span className="kk-it">established</span> brands</h2>
            <p className="kk-lead" style={{ marginBottom: 30 }}>Selected brands and organisations Advantage has served as their creative and marketing agency.</p>
            <div className="kk-wall">
              {m.clients.map((c) => <div className="kk-wall-tile" key={c.name}><LogoMark logo={c} /></div>)}
            </div>
            <a className="kk-story" style={{ color: "var(--kk-ink)", borderColor: "var(--kk-ink)", marginTop: 30 }} href={person.advantageInstagram} target="_blank" rel="noopener noreferrer">See Advantage on Instagram <Arrow /></a>
          </div>
        </section>
      )}

      <nav className="kk-pager" aria-label="More milestones">
        <Link to="/milestones/$slug" params={{ slug: prev.slug }}><small>← Previous chapter</small><b>{prev.title}</b></Link>
        <Link to="/milestones/$slug" params={{ slug: next.slug }}><small>Next chapter →</small><b>{next.title}</b></Link>
      </nav>
      <footer className="kk-foot"><div className="kk-wrap">© 2026 · {person.full} · Kingdom of Bahrain</div></footer>
    </div>
  );
}
