import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavIcons } from "@/components/icons";
import { Page, PageHeader } from "@/components/page";
import { ProjectCarousel } from "@/components/project-carousel";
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
      <div className="stack-v gap-40">
        {/* Compact Header Section */}
        <div className="stack-v gap-24">
          <PageHeader
            back={{ href: "/projects", label: "All projects" }}
            title={project.title}
            intro={project.summary}
          />

          {/* Overview - Compact with header */}
          {project.details?.length ? (
            <div className="stack-v gap-16">
              <h2 className="label">Overview</h2>
              <div className="stack-v gap-16">
                {project.details.map((p, i) => (
                  <p key={i} className="lead">{p}</p>
                ))}
              </div>
            </div>
          ) : null}

          {/* Project Link and Tag */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {project.tag && <span className="chip chip-light">{project.tag}</span>}
            {project.href && (
              <a href={project.href} target="_blank" rel="noreferrer" className="chip chip-dark" style={{ textDecoration: "none" }}>
                <NavIcons.arrowUpRight />
                Visit Live Site
              </a>
            )}
          </div>
        </div>

        {/* Project Screenshots Carousel */}
        {project.images && project.images.length > 0 && (
          <section className="stack-v gap-24">
            <h2 className="label">Screenshots</h2>
            <ProjectCarousel images={project.images} projectName={project.title} />
          </section>
        )}

        {/* Features and Built With - Side by Side */}
        {(project.features?.length || project.techStack?.length) && (
          <div className="project-details-grid">
            {project.features?.length ? (
              <section className="stack-v gap-24">
                <h2 className="label">Features</h2>
                <ul className="bullets">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </section>
            ) : null}

            {project.techStack?.length ? (
              <section className="stack-v gap-24">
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
        )}
      </div>
    </Page>
  );
}
