"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { Resume } from "./ui";
const links = ["home","about","projects","skills","contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55%" });
    links.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    const f = () => setScrolled(window.scrollY > 10);
    f(); addEventListener("scroll", f, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", f); };
  }, []);
  const items = links.map(id => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}
      className={`relative py-2 capitalize ${active === id ? "text-ink" : "text-muted hover:text-ink"}`}>
      {id}{active === id && <motion.i layoutId={open ? "m" : "d"} className="absolute inset-x-0 bottom-0 hidden h-px bg-ink md:block" />}
    </a>));
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || open ? "border-line bg-bg/90 backdrop-blur" : "border-transparent"}`}>
      <nav className="wrap flex h-20 items-center justify-between text-sm">
        <a href="#home" className="font-display text-2xl">Alexander.</a>
        <div className="hidden gap-8 md:flex">{items}</div>
        <div className="hidden md:block"><Resume /></div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="wrap flex flex-col items-start gap-3 pb-6 md:hidden">{items}<Resume /></div>}
    </header>
  );
}
