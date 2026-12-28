import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page, PageHeader } from "@/components/page";
import { PROJECTS, getProject } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.title ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <Page>
      <PageHeader
        back={{ href: "/projects", label: "All projects" }}
        title={project.title}
        intro={project.summary}
      />

      <div className="stack-v gap-40">
        {project.tag && (
          <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            <span className="chip chip-light">{project.tag}</span>
          </div>
        )}

        {project.details?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Overview</h2>
            {project.details.map((p, i) => (
              <p key={i} className="lead">{p}</p>
            ))}
          </section>
        ) : null}

        {project.features?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Features</h2>
            <ul className="bullets">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
        ) : null}

        {project.techStack?.length ? (
          <section className="stack-v gap-16">
            <h2 className="label">Built with</h2>
            <div className="stack-v">
              {project.techStack.map((g) => (
                <div key={g.category} className="kv">
                  <span>{g.category}</span>
                  <span>{g.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </Page>
  );
}
