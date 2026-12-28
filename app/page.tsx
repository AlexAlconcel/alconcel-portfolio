"use client";
import { MotionConfig, motion } from "motion/react";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import { Reveal, Shot, Socials, Resume } from "@/components/ui";
import { site, projects, skills, certificates } from "@/data/site";

export default function Page() {
  const wall = [0,1,0,1,0].map(i => projects[i]);
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <section id="home" className="relative min-h-screen pt-28">
          <div aria-hidden className="flex justify-center gap-3 [perspective:900px]">
            {wall.map((p, i) => <div key={i} className="w-64 shrink-0 opacity-60" style={{ transform: `rotateY(${(2 - i) * 12}deg)` }}><Shot src={p.image} label={p.name} className="h-44 w-full md:h-56" /></div>)}
          </div>
          <div className="relative z-10 mx-auto -mt-28 h-72 w-60 overflow-hidden rounded-t-full border border-line bg-panel md:-mt-40 md:h-96 md:w-80">
            {site.photo ? <img src={site.photo} alt={site.name} className="h-full w-full object-cover object-top" /> : <p className="grid h-full place-items-center text-sm text-muted">Your photo here</p>}
          </div>
          <div className="wrap relative z-20 mt-8 flex flex-col items-center gap-4">
            <Socials />
            <Resume />
          </div>
          <div className="wrap relative z-20 grid gap-8 py-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p className="text-sm text-muted">Hello, I’m {site.name}</p>
              <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
                {["Building Digital","Experiences","Through Code."].map((l, i) => <span key={l} className="block overflow-hidden pb-2"><motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: i * 0.12, duration: 0.7 }}>{l}</motion.span></span>)}
              </h1>
            </div>
            <div className="space-y-5">
              <p className="text-muted">An aspiring Full-Stack Developer and BSIT student who enjoys building functional, user-friendly and practical web applications.</p>
              <div className="flex flex-wrap gap-3"><a className="btn solid" href="#projects">View my projects</a><a className="btn" href="#contact">Get in touch</a></div>
            </div>
          </div>
        </section>

        <section id="about" className="wrap py-24"><Reveal>
          <h2 className="h2">About me</h2>
          <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
            <div className="max-w-2xl space-y-5 font-display text-2xl leading-relaxed">
              <p>I’m an Information Technology student and aspiring Full-Stack Developer from the Philippines with a passion for building web applications and practical digital solutions. I enjoy transforming ideas into functional systems, exploring new technologies, and continuously improving my development skills.</p>
              <p className="text-muted">Through academic projects and independent development, I’ve gained experience in frontend development, backend programming, database management, and system design. I also care about UI/UX design.</p>
            </div>
            <ul className="divide-y divide-line border-y border-line">{["BSIT background","Web application development","Database management","Problem solving","Continuous learning"].map(x => <li key={x} className="py-3">{x}</li>)}</ul>
          </div>
        </Reveal></section>

        <section id="projects" className="wrap py-24">
          <h2 className="h2">Featured projects</h2>
          <div className="space-y-24">{projects.map((p, i) => <Reveal key={p.name}>
            <article className="grid gap-8 md:grid-cols-2 md:items-start">
              <div className={`group overflow-hidden ${i % 2 ? "md:order-2" : ""}`}><Shot src={p.image} label={p.name} className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" /></div>
              <div className="space-y-4">
                <h3 className="font-display text-3xl">{p.title}</h3>
                <p className="text-muted">{p.description}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
                <details className="border-y border-line py-3"><summary className="cursor-pointer">Project details</summary><ul className="mt-3 list-disc pl-5 text-muted">{p.features.map(f => <li key={f}>{f}</li>)}</ul></details>
                <div className="flex gap-3">{p.github && <a className="btn" href={p.github}>GitHub</a>}{p.demo && <a className="btn" href={p.demo}>Live demo</a>}</div>
              </div>
            </article>
          </Reveal>)}</div>
        </section>

        <section id="skills" className="wrap py-24"><Reveal>
          <h2 className="h2">Technical skills</h2>
          {Object.entries(skills).map(([k, v]) => <div key={k} className="grid gap-3 border-t border-line py-6 md:grid-cols-[1fr_3fr]"><h3 className="text-muted">{k}</h3><ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-2xl">{v.map(s => <li key={s}>{s}</li>)}</ul></div>)}
        </Reveal></section>

        <section id="education" className="wrap py-24"><Reveal>
          <h2 className="h2">Education</h2>
          <p className="text-muted">{site.years}</p>
          <h3 className="mt-2 font-display text-3xl">Cavite State University – Silang Campus</h3>
          <p>Bachelor of Science in Information Technology</p>
          <p className="mt-3 max-w-xl text-muted">Studying web and system development, database management and interface design, and applying them in academic projects.</p>
          <h2 className="h2 mt-20">Certificates</h2>
          <ul>{certificates.map(c => <li key={c.file} className="border-t border-line"><a href={c.file} target="_blank" className="flex flex-col justify-between gap-2 py-6 hover:bg-panel md:flex-row"><span className="font-display text-2xl">{c.title}</span><span className="text-sm text-muted md:text-right">{c.by}<br />{c.note}</span></a></li>)}</ul>
        </Reveal></section>

        <section id="contact" className="wrap grid gap-12 py-24 md:grid-cols-2">
          <div><h2 className="h2">Let’s work together.</h2>
            <p className="mb-6 max-w-md text-muted">Recruiter, employer or client, I’d be glad to hear about your role or project.</p>
            <p className="mb-4">{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <span className="text-muted">Email address (add yours)</span>}</p>
            <Socials /></div>
          <Contact />
        </section>
      </main>
      <footer className="border-t border-line py-10"><div className="wrap space-y-5 text-sm">
        <p className="font-display text-3xl">Built with care, and still learning.</p>
        <div className="flex flex-wrap gap-5">{["home","about","projects","skills","contact"].map(x => <a key={x} href={`#${x}`} className="capitalize text-muted hover:text-ink">{x}</a>)}</div>
        <Socials /><Resume />
        <p className="text-muted">© {new Date().getFullYear()} {site.name}</p>
      </div></footer>
    </MotionConfig>
  );
}
