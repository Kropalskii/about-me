"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { contacts, projects, skills, t, type Lang } from "./content";

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("ru");
  const c = t[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useReveal(lang);

  const tg = `https://t.me/${contacts.telegram}`;

  return (
    <div className="page">
      <div className="blob blob-a" aria-hidden />
      <div className="blob blob-b" aria-hidden />
      <div className="blob blob-c" aria-hidden />

      <header className="nav">
        <a href="#top" className="logo">ДА</a>
        <nav className="nav-links">
          <a href="#about">{c.nav.about}</a>
          <a href="#stories">{c.nav.stories}</a>
          <a href="#projects">{c.nav.projects}</a>
          <a href="#growth">{c.nav.growth}</a>
          <a href="#contact">{c.nav.contact}</a>
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {(["ru", "en"] as const).map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? "on" : ""}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero wrap">
          <div className="hero-text">
            <p className="eyebrow pop" style={{ animationDelay: "0ms" }}>{c.hello}</p>
            <h1 className="pop" style={{ animationDelay: "80ms" }}>
              <span className="grad">{c.name}</span>
            </h1>
            <p className="role pop" style={{ animationDelay: "160ms" }}>{c.role}</p>
            <p className="lead pop" style={{ animationDelay: "240ms" }}>{c.lead}</p>
            <div className="ctas pop" style={{ animationDelay: "320ms" }}>
              <a className="btn btn-main" href={tg} target="_blank" rel="noreferrer">{c.cta} →</a>
              <a className="btn btn-ghost" href="#projects">{c.ctaSecondary}</a>
            </div>
            <ul className="stats pop" style={{ animationDelay: "400ms" }}>
              {c.stats.map((s) => (
                <li key={s.l}><b>{s.n}</b><span>{s.l}</span></li>
              ))}
            </ul>
          </div>
          <div className="hero-photo pop" style={{ animationDelay: "120ms" }}>
            <div className="photo-ring">
              <Image src="/photo.jpg" alt={c.name} width={541} height={722} priority />
            </div>
            <span className="sticker s1">🏹</span>
            <span className="sticker s2">📊</span>
            <span className="sticker s3">🤖</span>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-label={c.skillsTitle}>
          <div className="track">
            {[...skills, ...skills].map((s, i) => (
              <span key={i}>{s}<i>✦</i></span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="wrap section">
          <h2 data-reveal>{c.aboutTitle}</h2>
          <div className="about-grid">
            <div className="about-text" data-reveal>
              {c.aboutText.map((p) => <p key={p}>{p}</p>)}
              <p className="muted">{c.langs}</p>
            </div>
            <div className="hobbies">
              <h3 data-reveal>{c.hobbiesTitle}</h3>
              {c.hobbies.map((h, i) => (
                <div className="hobby" key={h.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="hobby-icon">{h.icon}</span>
                  <div><b>{h.title}</b><p>{h.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STORIES */}
        <section id="stories" className="stories">
          <div className="wrap stories-grid">
            <div data-reveal>
              <span className="tag">Claude Code</span>
              <h2>{c.storiesTitle}</h2>
              <p className="stories-lead">{c.storiesLead}</p>
              <ul className="checks">
                {c.storiesPoints.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <div className="phones">
              {[1, 2].map((n, i) => (
                <figure key={n} className={`phone phone-${n}`} data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
                  <Image src={`/island-${n}.jpg`} alt={c.storyCaptions[i]} width={540} height={960} />
                  <figcaption>{c.storyCaptions[i]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="wrap section">
          <h2 data-reveal>{c.projectsTitle}</h2>
          <p className="section-lead" data-reveal>{c.projectsLead}</p>
          <div className="cards">
            {projects.map((p, i) => {
              const inner = (
                <>
                  <div className="card-top">
                    <h3>{p.title}</h3>
                    <span className="arrow">{p.url ? "↗" : "◆"}</span>
                  </div>
                  <p>{p.text[lang]}</p>
                  <div className="chips">
                    {p.stack.map((s) => <span key={s}>{s}</span>)}
                  </div>
                  <span className="card-foot">{p.url ? c.openRepo : c.studyProject}</span>
                </>
              );
              const cls = `card c-${p.color}`;
              const style = { transitionDelay: `${(i % 3) * 80}ms` };
              return p.url ? (
                <a key={p.title} href={p.url} target="_blank" rel="noreferrer" className={cls} data-reveal style={style}>{inner}</a>
              ) : (
                <div key={p.title} className={cls} data-reveal style={style}>{inner}</div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="wrap section">
          <h2 data-reveal>{c.expTitle}</h2>
          <ol className="timeline">
            {c.exp.map((e) => (
              <li key={e.what} data-reveal>
                <span className="when">{e.when}</span>
                <div>
                  <b>{e.what}</b> <span className="where">· {e.where}</span>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* GROWTH */}
        <section id="growth" className="wrap section">
          <h2 data-reveal>{c.growthTitle}</h2>
          <p className="section-lead" data-reveal>{c.growthLead}</p>
          <div className="growth">
            {c.growth.map((g, i) => (
              <div key={g.title} className={`step ${i === c.growth.length - 1 ? "goal" : ""}`} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="num">{i === c.growth.length - 1 ? "★" : `0${i + 1}`}</span>
                <b>{g.title}</b>
                <p>{g.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="wrap section">
          <div className="contact" data-reveal>
            <h2>{c.contactTitle}</h2>
            <p>{c.contactLead}</p>
            <div className="contact-links">
              <a className="btn btn-main big" href={tg} target="_blank" rel="noreferrer">Telegram @{contacts.telegram}</a>
              <a className="pill" href={`mailto:${contacts.email}`}>{contacts.email}</a>
              <a className="pill" href={`tel:${contacts.phone.replace(/\s/g, "")}`}>{contacts.phone}</a>
              <a className="pill" href={`https://github.com/${contacts.github}`} target="_blank" rel="noreferrer">github.com/{contacts.github}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© 2026 {c.name}</span>
        <span>{c.madeWith}</span>
      </footer>
    </div>
  );
}
