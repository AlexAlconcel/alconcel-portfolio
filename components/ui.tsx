"use client";
import { motion } from "motion/react";
import { site } from "@/data/site";

export const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
);

export const Shot = ({ src, label, className = "" }: { src: string; label: string; className?: string }) =>
  src ? <img src={src} alt={`${label} screenshot`} loading="lazy" className={`object-cover ${className}`} />
      : <div className={`grid place-items-center border border-line bg-panel text-center ${className}`}><span className="font-display text-2xl text-muted">{label}<small className="block font-sans text-xs">Screenshot coming soon</small></span></div>;

export const Socials = () => {
  const links = [
    ["GitHub", site.github],
    ["Facebook", site.facebook],
    ["LinkedIn", site.linkedin],
    ["Instagram", site.instagram],
    ["Gmail", site.email ? `mailto:${site.email}` : ""],
  ] as const;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {links.map(([n, url]) =>
        url ? <a key={n} href={url} {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })} className="underline underline-offset-4">{n}</a>
            : <span key={n} className="text-muted">{n}</span>)}
    </div>
  );
};

export const Resume = () => site.resume
  ? <a className="btn" href={site.resume} download>Download resume</a>
  : <span className="btn cursor-not-allowed opacity-60">Resume coming soon</span>;
