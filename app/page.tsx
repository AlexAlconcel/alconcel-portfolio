import Link from "next/link";
import { Page } from "@/components/page";
import { TechIcon } from "@/components/tech-icon";
import { GitHubContributions } from "@/components/github-contributions";
import {
  HEADLINE, INTRO, LOCATION, METRICS, NAME, NICHE, PROJECTS, ROLE, STACK, GITHUB_USERNAME,
} from "@/lib/data";

export default function Home() {
  const pad = (n: number) => String(n).padStart(2, "0");
  
  return (
    <Page>
      <section className="stack-v gap-24">
        <div className="hero-section">
          <Link href="/about" data-tooltip="About me">
            <img src="/photo.png" alt={NAME} className="avatar-large clickable-avatar" />
          </Link>
          <div className="hero-content">
            <div className="stack-v" style={{ gap: 2, marginBottom: 16 }}>
              <span className="identity-name">{NAME}</span>
              <span className="identity-role">{ROLE} · {LOCATION}</span>
            </div>
            <p className="lead" style={{ margin: 0, marginBottom: 16 }}>
              {INTRO} <Link href="/about" className="underline">More about me</Link>
            </p>
            <div className="niche">
              <span className="label">Current niche</span>
              <span className="chip chip-dark"><span className="dot" />{NICHE.primary}</span>
              {NICHE.secondary.map((n) => (
                <span key={n} className="chip chip-light">{n}</span>
              ))}
            </div>
          </div>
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

      <section id="work" className="stack-v gap-16">
        <div className="stack-v gap-16">
          <div className="section-head">
            <h2 className="label">Projects</h2>
            <span className="count">{pad(PROJECTS.length)}</span>
          </div>
          <div className="stack-v">
            {PROJECTS.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="row">
                {p.images && p.images.length > 0 ? (
                  <img src={p.images[0]} alt="" className="thumb" />
                ) : (
                  <div className="thumb" />
                )}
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
          <h2 className="label">GitHub Activity</h2>
          <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer" className="count">View profile</a>
        </div>
        <GitHubContributions username={GITHUB_USERNAME} />
      </section>

      <section className="stack-v gap-16">
        <div className="section-head">
          <h2 className="label">Stack</h2>
          <Link href="/stack" className="count">View all</Link>
        </div>
        <div className="stack-v">
          {STACK.slice(0, 3).map((g) => (
            <div key={g.category} className="kv">
              <span>{g.category}</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {g.items.map((item) => (
                  <div key={item.name} className="tech-item">
                    <TechIcon icon={item.icon} color={item.color} size={16} />
                    <span style={{ fontSize: 14 }}>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}
