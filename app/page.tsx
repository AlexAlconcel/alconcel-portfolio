import Link from "next/link";
import { Page } from "@/components/page";
import {
  HEADLINE, INTRO, LOCATION, METRICS, NAME, NICHE, PROJECTS, ROLE, STACK,
} from "@/lib/data";

export default function Home() {
  const pad = (n: number) => String(n).padStart(2, "0");
  
  return (
    <Page>
      <section className="stack-v gap-40">
        <div className="identity">
          <img src="/photo.png" alt={NAME} className="avatar" />
          <div className="stack-v" style={{ gap: 2 }}>
            <span className="identity-name">{NAME}</span>
            <span className="identity-role">{ROLE} · {LOCATION}</span>
          </div>
        </div>

        <h1 className="page-title">
          {HEADLINE.lead} <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 400 }}>{HEADLINE.emphasis}</span>
        </h1>

        <p className="lead">
          {INTRO} <Link href="/about" className="underline">More about me</Link>
        </p>

        <div className="niche">
          <span className="label">Current niche</span>
          <span className="chip chip-dark"><span className="dot" />{NICHE.primary}</span>
          {NICHE.secondary.map((n) => (
            <span key={n} className="chip chip-light">{n}</span>
          ))}
        </div>

        <div className="metrics">
          {METRICS.map((m) => (
            <div key={m.label} className="stack-v gap-4">
              <span className="metric-value">{m.value}</span>
              <span className="metric-label">{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="stack-v gap-56">
        <div className="stack-v gap-16">
          <div className="section-head">
            <h2 className="label">Projects</h2>
            <span className="count">{pad(PROJECTS.length)}</span>
          </div>
          <div className="stack-v">
            {PROJECTS.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="row">
                <div className="thumb" />
                <div className="row-body">
                  <span className="row-title">{p.title}</span>
                  <span className="row-sub">{p.summary}</span>
                </div>
                {p.tag && <span className="row-tag">{p.tag}</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stack-v gap-16">
        <div className="section-head">
          <h2 className="label">Stack</h2>
          <Link href="/stack" className="count">View all</Link>
        </div>
        <div className="stack-v">
          {STACK.map((g) => (
            <div key={g.category} className="kv">
              <span>{g.category}</span>
              <span>{g.items.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}
