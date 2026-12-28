import type { Metadata } from "next";
import { Page, PageHeader } from "@/components/page";
import { TechIcon } from "@/components/tech-icon";
import { STACK } from "@/lib/data";

export const metadata: Metadata = { title: "Stack" };

export default function StackPage() {
  return (
    <Page>
      <PageHeader 
        back={{ href: "/", label: "Home" }} 
        title="Stack" 
        intro="The tools and technologies I use to build web applications." 
      />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px" }}>
        {STACK.map((g) => (
          <section key={g.category} className="stack-v gap-16">
            <h2 className="label">{g.category}</h2>
            <div className="stack-v">
              {g.items.map((item) => (
                <div key={item.name} className="tech-row">
                  <TechIcon icon={item.icon} color={item.color} size={28} />
                  <span className="row-title">{item.name}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  );
}
