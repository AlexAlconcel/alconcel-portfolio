"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavIcons } from "@/components/icons";
import { ResumeModal } from "@/components/resume-modal";
import { EMAIL, LOCATION, NAME, PROJECTS, STACK, TIMEZONE, WORK_LINKS } from "@/lib/data";

type Item = { href: string; label: string; icon: keyof typeof NavIcons; count?: number };

const pad = (n: number) => String(n).padStart(2, "0");

// Goes in <head>: applies the saved theme before first paint.
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
      }}
    />
  );
}

function toggleTheme() {
  const root = document.documentElement;
  const saved = root.getAttribute("data-theme");
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const next = dark ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "Portfolio",
    items: [
      { href: "/projects", label: "Projects", icon: "projects", count: PROJECTS.length },
      { href: "/stack", label: "Stack", icon: "stack", count: STACK.reduce((n, g) => n + g.items.length, 0) },
      { href: "/about", label: "About me", icon: "about" },
    ],
  },
  {
    title: "Connect",
    items: [
      { href: "/links", label: "Links", icon: "links", count: WORK_LINKS.length + 2 },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2000);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const isHome = pathname === "/";

  useLayoutEffect(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t) document.documentElement.setAttribute("data-theme", t);
    } catch {}
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {isHome && (
        <header className="mobile-bar">
          <button type="button" className="icon-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M3.5 6h13M3.5 10h13M3.5 14h13" /></svg>
          </button>
          <Link href="/" className="mobile-bar-name">{NAME}</Link>
          <span className="status mobile-bar-status"><span className="dot" />Available</span>
        </header>
      )}
      {open && <div className="scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <aside className={`sidebar${open ? " is-open" : ""}`}>
        <div className="sidebar-panel">
          <div className="sidebar-top">
            <Link href="/" className="sidebar-name">{NAME}</Link>
            <button 
              type="button" 
              className="icon-btn sidebar-resume" 
              aria-label="View Resume" 
              onClick={() => setResumeModalOpen(true)}
              title="View Resume"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </button>
          </div>

          <button type="button" className={`sidebar-cta${copied ? " is-copied" : ""}`} onClick={copyEmail} aria-live="polite">
            {copied ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" /><path d="m2.5 4.5 5.5 4 5.5-4" /></svg>
            )}
            <span className="sidebar-cta-label">{copied ? "Email copied" : "Contact"}</span>
            <span className="sidebar-cta-dot" aria-label="Available" />
          </button>

          <nav aria-label="Main" className="nav">
            {GROUPS.map((group) => (
              <div key={group.title} className="nav-group">
                <span className="nav-label">{group.title}</span>
                {group.items.map((item) => {
                  const Icon = NavIcons[item.icon];
                  return (
                    <Link key={item.href} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
                      <Icon />
                      {item.label}
                      {item.count !== undefined && <span className="nav-count">{pad(item.count)}</span>}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="sidebar-foot">
            <div className="sidebar-foot-text">
              <span className="sidebar-foot-place">{LOCATION}</span>
              <span>{TIMEZONE}</span>
            </div>
            <button type="button" className="foot-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.75" /><path d="M8 2.25a5.75 5.75 0 010 11.5z" fill="currentColor" /></svg>
            </button>
            <a href={`mailto:${EMAIL}`} className="foot-btn" aria-label="Email">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" /><path d="m2.5 4.5 5.5 4 5.5-4" /></svg>
            </a>
            {WORK_LINKS.filter((l) => l.label === "LinkedIn").map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="foot-btn" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            ))}
          </div>
        </div>
      </aside>
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
