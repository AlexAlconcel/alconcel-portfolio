"use client";
import { MotionConfig, motion } from "motion/react";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Reveal, Shot } from "@/components/ui";
import { site, projects, skills, certificates } from "@/data/site";

export default function Page() {
  const wall = [0,1,0,1,0].map(i => projects[i]);
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <section id="home" className="relative min-h-screen overflow-hidden pt-20">
          {/* Background 3D Project Cards */}
          <div aria-hidden className="absolute inset-0 flex items-center justify-center gap-6 opacity-50 [perspective:1200px]">
            {wall.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, rotateY: (2 - i) * 15 }}
                animate={{ opacity: 0.5, rotateY: (2 - i) * 15 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="w-72 shrink-0"
                style={{ transform: `rotateY(${(2 - i) * 15}deg) translateZ(${Math.abs(2 - i) * -50}px)` }}
              >
                <Shot src={p.image} label={p.name} className="h-48 w-full" />
              </motion.div>
            ))}
          </div>

          {/* Main Content */}
          <div className="wrap relative z-10 grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:items-center md:py-32">
            {/* Left Side - Text Content */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-sm uppercase tracking-wider text-muted"
              >
                Hi, I'm John Rex T. Partoza
              </motion.p>
              <h1 className="font-display text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
                {["Full Stack", "Developer"].map((l, i) => (
                  <span key={l} className="block overflow-hidden pb-2">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap gap-3 pt-4"
              >
                <a className="btn solid" href="#projects">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                  Start a project
                </a>
                <a className="btn" href={site.resume} download>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Resume
                </a>
              </motion.div>
            </div>

            {/* Right Side - Photo with Info Cards */}
            <div className="relative flex items-center justify-center">
              {/* Floating Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="relative z-20"
              >
                <div className="relative h-[420px] w-[320px] md:h-[500px] md:w-[380px]">
                  {site.photo ? (
                    <img
                      src={site.photo}
                      alt={site.name}
                      className="h-full w-full object-cover"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
                        filter: "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.5))"
                      }}
                    />
                  ) : (
                    <div className="grid h-full place-items-center bg-panel text-sm text-muted">
                      Your photo here
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Status Card - Top Right */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute right-0 top-20 z-30 rounded-lg border border-line bg-panel/90 px-4 py-3 backdrop-blur-sm md:right-10"
              >
                <p className="text-xs text-muted">Status</p>
                <p className="flex items-center gap-2 text-sm font-medium">
                  <span className="inline-block h-2 w-2 rounded-full bg-green-500"></span>
                  Open for work
                </p>
              </motion.div>

              {/* Location Card - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-32 right-0 z-30 rounded-lg border border-line bg-panel/90 px-4 py-3 backdrop-blur-sm md:right-10"
              >
                <p className="text-xs text-muted">Based in</p>
                <p className="text-sm font-medium">{site.location || "Davao City, Philippines"}</p>
              </motion.div>

              {/* Bio Card - Bottom Left */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-10 left-0 z-30 max-w-xs rounded-lg border border-line bg-panel/90 px-5 py-4 backdrop-blur-sm md:left-auto md:right-0"
              >
                <p className="text-sm leading-relaxed text-muted">
                  "Full-stack developer in Davao City, Philippines — building thoughtful and impactful web, mobile, and desktop applications."
                </p>
                <p className="mt-2 font-display text-lg italic">John Rex</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="about" className="wrap py-24"><Reveal>
          <h2 className="h2">About me</h2>
          <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
            <div className="max-w-2xl space-y-5 font-display text-2xl leading-relaxed">
              <p>I'm an Information Technology student and aspiring Full-Stack Developer from the Philippines with a passion for building web applications and practical digital solutions. I enjoy transforming ideas into functional systems, exploring new technologies, and continuously improving my development skills.</p>
              <p className="text-muted">Through academic projects and independent development, I've gained experience in frontend development, backend programming, database management, and system design. I also care about UI/UX design.</p>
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
          <div><h2 className="h2">Let's work together.</h2>
            <p className="max-w-md text-muted">Recruiter, employer or client, I'd be glad to hear about your role or project.</p>
          </div>
          <Contact />
        </section>
      </main>
      <Footer />
    </MotionConfig>
  );
}
