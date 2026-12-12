"use client";

import Link from "next/link";
import { useState } from "react";

type ServiceLink = { href: string; label: string };

export function MobileMenu({ serviceLinks, areaHref }: { serviceLinks: ServiceLink[]; areaHref: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="mobile-menu">
      <button
        className="mobile-menu-button"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span></span><span></span>
      </button>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isOpen}>
        <p className="mobile-menu-label">Explore</p>
        <Link href="/about" onClick={closeMenu}>About</Link>
        {serviceLinks.map((item) => <Link key={item.href} href={item.href} onClick={closeMenu}>{item.label}</Link>)}
        <Link href="/services" onClick={closeMenu}>All services</Link>
        <Link href="/projects" onClick={closeMenu}>Projects</Link>
        <Link href={areaHref} onClick={closeMenu}>Areas we serve</Link>
        <Link href="/faqs" onClick={closeMenu}>FAQs</Link>
        <Link href="/contact" onClick={closeMenu}>Contact</Link>
        <Link href="/#our-approach" onClick={closeMenu}>Our approach</Link>
        <Link className="button button-amber" href="/quote" onClick={closeMenu}>Request an assessment <span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
  );
}
