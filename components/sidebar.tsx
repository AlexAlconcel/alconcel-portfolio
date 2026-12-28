"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavIcons } from "@/components/icons";
import { ResumeModal } from "@/components/resume-modal";
import { EMAIL, GITHUB_URL, LOCATION, NAME, PROJECTS, SOCIAL_LINKS, STACK, TIMEZONE, WORK_LINKS } from "@/lib/data";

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
            <Link href="/" className="sidebar-name-with-logo" data-tooltip="Back to home">
              <img src="/logo.svg" alt="Logo" className="sidebar-logo" />
              <span className="sidebar-name">{NAME}</span>
            </Link>
            <button 
              type="button" 
              className="icon-btn sidebar-resume" 
              aria-label="View Resume" 
              onClick={() => setResumeModalOpen(true)}
              data-tooltip="View Resume"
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
            <a 
              href={GITHUB_URL} 
              target="_blank" 
              rel="noreferrer" 
              className="foot-btn" 
              aria-label="GitHub"
              data-tooltip="GitHub"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>
            {SOCIAL_LINKS.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                target="_blank" 
                rel="noreferrer" 
                className="foot-btn" 
                aria-label={link.label}
                data-tooltip={link.label}
              >
                {link.icon === "facebook" && (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                )}
                {link.icon === "instagram" && (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                )}
              </a>
            ))}
            <button 
              type="button" 
              className="foot-btn" 
              onClick={toggleTheme} 
              aria-label="Toggle dark mode"
              data-tooltip="Toggle theme"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.75" /><path d="M8 2.25a5.75 5.75 0 010 11.5z" fill="currentColor" /></svg>
            </button>
            <a 
              href={`mailto:${EMAIL}`} 
              className="foot-btn" 
              aria-label="Email"
              data-tooltip="Send email"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1.5" /><path d="m2.5 4.5 5.5 4 5.5-4" /></svg>
            </a>
          </div>
        </div>
      </aside>
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </>
  );
}
