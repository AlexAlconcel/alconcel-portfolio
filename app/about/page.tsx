import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { ABOUT_INTRO, CERTIFICATES, LOCATION, NAME, ROLE, WORK } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="About me" />

      <section className="stack-v gap-32">
        <div className="identity">
          <img src="/photo.png" alt={NAME} className="avatar" />
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name">{NAME}</span>
            <span className="identity-role">{ROLE} · {LOCATION}</span>
          </div>
        </div>

        <div className="stack-v gap-16">
          {ABOUT_INTRO.map((p, i) => (
            <p key={i} className="lead">{p}</p>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/links" className="chip chip-dark">Get in touch</a>
        </div>
      </section>

      <section className="stack-v gap-24">
        <h2 className="label">Experience</h2>
        <div className="stack-v">
          {WORK.map((w) => (
            <div key={w.role} className="stack-v gap-16" style={{ padding: "24px 0", borderTop: "1px solid var(--line)" }}>
              <div className="section-head">
                <span className="row-title">{w.role} <span style={{ color: "var(--muted)" }}>· {w.company}</span></span>
                <span className="count">{w.period}</span>
              </div>
              {w.bullets.length > 0 && <ul className="bullets">{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {w.tags.length > 0 && <span className="row-sub">{w.tags.join(" · ")}</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="stack-v gap-24">
        <h2 className="label">Certificates</h2>
        <div className="stack-v">
          {CERTIFICATES.map((c) => (
            <a key={c.file} href={c.file} target="_blank" rel="noreferrer" className="row">
              <div className="row-body">
                <span className="row-title">{c.title}</span>
                <span className="row-sub">{c.by} · {c.note}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}
