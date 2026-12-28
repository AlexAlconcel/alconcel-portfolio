import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHeader } from "@/components/page";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <Page>
      <PageHeader
        back={{ href: "/", label: "Home" }}
        title="Projects"
        intro="Systems I've built for learning and practice, showcasing my skills in full-stack development."
      />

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
    </Page>
  );
}
