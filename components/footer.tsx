import Link from "next/link";
import { Brand } from "@/components/brand";
import { CookieSettingsButton } from "@/components/cookie-consent";
import { getAreas, getSettings } from "@/lib/content";
import { getPhoneHref, getWhatsAppHref } from "@/lib/phone";

export async function Footer() {
  const [settings, areas] = await Promise.all([getSettings(), getAreas()]);
  const phoneHref = getPhoneHref(settings.phone);
  const whatsAppHref = getWhatsAppHref(settings.whatsapp);
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand variant="light" />
            <p>Electrical engineering, energy and security systems for sites across Kenya.</p>
            {whatsAppHref && <a className="footer-contact-link" href={whatsAppHref} target="_blank" rel="noreferrer">WhatsApp us</a>}
            {settings.email && <a className="footer-contact-link" href={`mailto:${settings.email}`}>{settings.email}</a>}
            {phoneHref && <a className="footer-contact-link" href={phoneHref}>{settings.phone}</a>}
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link href="/services">Our services</Link>
            <Link href="/about">About us</Link>
            <Link href="/projects">Project portfolio</Link>
            <Link href="/faqs">Frequently asked questions</Link>
            <Link href="/contact">Contact us</Link>
            <Link href="/quote">Request an assessment</Link>
            <Link href="/#our-approach">How it works</Link>
          </div>
          <div className="footer-column">
            <h2>Our services</h2>
            <Link href="/services/solar-panels">Solar PV</Link>
            <Link href="/services/home-batteries">Home batteries</Link>
            <Link href="/services/cctv-security">CCTV & security</Link>
            <Link href="/services/electrical-engineering">Electrical engineering</Link>
            <Link href="/services/electric-fencing">Electric fencing</Link>
            <Link href="/services/electrical-wiring">Electrical wiring</Link>
            <Link href="/services/ev-chargers">EV charging</Link>
          </div>
          <div className="footer-column">
            <h2>Local coverage</h2>
            {areas.slice(0, 5).map((area) => <Link key={area.slug} href={`/areas/${area.slug}`}>{area.city}</Link>)}
            <span className="footer-region">{settings.address}</span>
          </div>
        </div>
        <div className="footer-trust">
          {settings.trustSignals.map((signal) => (
            <div key={signal.label}><span className="trust-check" aria-hidden="true">✓</span><span><b>{signal.label}</b><small>{signal.value}</small></span></div>
          ))}
        </div>
        <details className="footer-photo-credits">
          <summary>Photo credits</summary>
          <div className="footer-photo-credits-content">
            <p>Electrical engineering and solar array photos: Unsplash, used under the <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a>.</p>
            <p>Battery and switchboard photo: <a href="https://commons.wikimedia.org/w/index.php?curid=185024347" target="_blank" rel="noreferrer">DezzignProtect</a>, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.</p>
            <p>CCTV photo, “Metro Police &apos;Neighborhood&apos; CCTV, North Capitol St.”: <a href="https://www.flickr.com/photos/38782010@N00/279418036" target="_blank" rel="noreferrer">takomabibelot</a>, licensed under <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>.</p>
          </div>
        </details>
        <div className="footer-bottom">
          <span>© {settings.businessName}. All rights reserved.</span>
          <span>Project scope and pricing follow technical review.</span>
          <CookieSettingsButton />
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
