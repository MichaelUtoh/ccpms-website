"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OpenModalButton } from "./ModalProvider";

const links = [
  ["/#mobile-pbx", "Mobile Cloud PBX"],
  ["/ccpms", "CCPMS"],
  ["/qae", "QAE"],
  ["/website-app-development", "Website/App Development"],
  ["/about", "About Us"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href.split("#")[0];
  return (
    <div className="nav-wrap">
      <nav className="container">
        <Link className="brand" href="/" aria-label="AGaf Global Systems home" aria-current={pathname === "/" ? "page" : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo" src="/logo.jpeg" alt="AGaf Global Systems" />
        </Link>
        <div className={`nav-links${open ? " open" : ""}`}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={isCurrent(href) ? "current-page" : undefined}
              aria-current={isCurrent(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <Link className="btn btn-outline" href="/ccpms">Explore CCPMS</Link>
          <OpenModalButton modal="signup" className="btn btn-gold">
            Get Started <span>→</span>
          </OpenModalButton>
        </div>
        <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>☰</button>
      </nav>
    </div>
  );
}
