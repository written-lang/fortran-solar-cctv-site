import Link from "next/link";
import { Brand } from "@/components/brand";
import { MobileMenu } from "@/components/mobile-menu";
import { getAreas, getSettings } from "@/lib/content";
import { getPhoneHref, getWhatsAppHref } from "@/lib/phone";

const serviceLinks = [
  { href: "/services/solar-panels", label: "Solar panels" },
  { href: "/services/home-batteries", label: "Home batteries" },
  { href: "/services/cctv-security", label: "CCTV & security" },
  { href: "/services/electrical-engineering", label: "Electrical engineering" },
  { href: "/services/electric-fencing", label: "Electric fencing" },
  { href: "/services/electrical-wiring", label: "Electrical wiring" },
];

export async function Header() {
  const [settings, areas] = await Promise.all([getSettings(), getAreas()]);
  const phoneLink = getPhoneHref(settings.phone);
  const whatsappLink = getWhatsAppHref(settings.whatsapp);
  const contactHref = phoneLink || whatsappLink || (settings.email ? `mailto:${settings.email}` : "/contact");
  const contactLabel = phoneLink
    ? `Call ${settings.phone}`
    : whatsappLink
      ? "Message us on WhatsApp"
      : settings.email
        ? `Email ${settings.email}`
        : "Contact us";
  const mobileContactLabel = phoneLink ? "Call" : whatsappLink ? "WhatsApp" : settings.email ? "Email" : "Contact";
  const areaHref = `/areas/${areas[0]?.slug ?? "kenya-wide"}`;
  return (
    <>
      <div className="topline">
        <div className="site-container topline-inner">
          <span>Electrical engineering, energy and security across Kenya.</span>
          {contactHref.startsWith("/") ? (
            <Link href={contactHref}>{contactLabel} <span aria-hidden="true">↗</span></Link>
          ) : (
            <a href={contactHref}>{contactLabel} <span aria-hidden="true">↗</span></a>
          )}
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/about">About</Link>
            <details className="nav-dropdown">
              <summary>Services <span aria-hidden="true">⌄</span></summary>
              <div className="dropdown-panel">
                {serviceLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
                <Link className="dropdown-all" href="/services">All services <span aria-hidden="true">→</span></Link>
              </div>
            </details>
            <Link href="/projects">Projects</Link>
            <Link href="/faqs">FAQs</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className="header-actions">
            {phoneLink && <a className="header-phone" href={phoneLink}>{settings.phone}</a>}
            <Link className="button button-dark header-cta" href="/quote">Request an assessment <span aria-hidden="true">↗</span></Link>
          </div>

          <a
            className="mobile-contact-link"
            href={contactHref}
            aria-label={contactLabel}
          >
            {mobileContactLabel}
          </a>
          <MobileMenu serviceLinks={serviceLinks} areaHref={areaHref} />
        </div>
      </header>
    </>
  );
}
