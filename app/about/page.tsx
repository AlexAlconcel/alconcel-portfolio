import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { ABOUT_INTRO, CERTIFICATES, LOCATION, NAME, ROLE, WORK } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Page>
      <PageHeader back={{ href: "/", label: "Home" }} title="About me" />

      <section className="stack-v gap-24">
        <div className="identity">
          <img src="/photo.png" alt={NAME} className="avatar" />
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name">{NAME}</span>
            <span className="identity-role">{ROLE} · {LOCATION}</span>
          </div>
        </div>

        <div className="stack-v gap-12">
          {ABOUT_INTRO.map((p, i) => (
            <p key={i} className="lead">{p}</p>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/links" className="chip chip-dark">Get in touch</a>
        </div>
      </section>

      <section className="stack-v gap-16">
        <h2 className="label">Education</h2>
        <div className="stack-v">
          {WORK.map((w) => (
            <div key={w.role} className="education-item">
              <div className="education-header">
                <div className="education-content">
                  <span className="row-title">{w.role}</span>
                  <span className="count">{w.period}</span>
                </div>
              </div>
              <div className="education-university">
                {w.logo && (
                  <img src={w.logo} alt={w.company} className="university-logo" />
                )}
                <span className="row-sub">{w.company}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="stack-v gap-16">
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
