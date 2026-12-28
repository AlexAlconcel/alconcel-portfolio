"use client";
import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";

const socials = [
  { name: "Facebook", href: site.facebook, Icon: FacebookIcon },
  { name: "Instagram", href: site.instagram, Icon: InstagramIcon },
  { name: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { name: "GitHub", href: site.github, Icon: GitHubIcon },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-14 py-16 md:grid-cols-2 md:gap-10">
        <div>
          <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-muted uppercase">
            <span className="size-2 rounded-full bg-emerald-400" aria-hidden />
            Available for work
          </p>
          <p className="mt-6 text-muted">For work, collabs & everything else, reach me at</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Mail className="size-4 shrink-0 text-muted" aria-hidden />
            <a href={`mailto:${site.email}`} className="text-lg">{site.email}</a>
            <button type="button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"} className="text-muted transition hover:text-ink">
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            </button>
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-muted uppercase">Socials</p>
          <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {socials.map(({ name, href, Icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 py-1">
                  <Icon />
                  <span>{name}</span>
                  <ArrowUpRight className="ml-auto size-4 text-muted transition group-hover:text-ink" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="flex items-center gap-2"><MapPin className="size-4" aria-hidden /> {site.location}</p>
      </div>
    </footer>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.2C12.2 3 11 4.4 11 6.6v1.9H9v2.8h2V21h3v-9.7h2.3l.4-2.8h-2.7z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M6.5 9H3.7v11.2h2.8V9zM5.1 3.6A1.7 1.7 0 1 0 5.1 7a1.7 1.7 0 0 0 0-3.4zM20.3 20.2h-2.8v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6H10.8V9h2.7v1.5h.1c.4-.7 1.3-1.5 2.7-1.5 2.9 0 3.4 1.9 3.4 4.4v6.8z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1.1 1.5 1.1.9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5.1 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 4-2.3 4.8-4.6 5.1.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.2 10.2 0 0 0 22 12.2C22 6.6 17.5 2 12 2z" />
    </svg>
  );
}
