import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getSettings } from "@/lib/content";
import { getPhoneHref, getWhatsAppHref } from "@/lib/phone";

export const metadata: Metadata = {
  title: "Contact Fortran | Electrical Engineering in Kenya",
  description: "Enquire about electrical engineering, solar, battery storage, electric fencing, wiring or CCTV projects across Kenya.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  const phoneHref = getPhoneHref(settings.phone);
  const whatsAppHref = getWhatsAppHref(settings.whatsapp);
  const hasContactMethods = phoneHref || whatsAppHref || settings.email;

  return (
    <>
      <PageHero
        eyebrow="Contact · Kenya"
        title="Start with a conversation about your project."
        description="Tell us what you need, where the property is and what you hope to achieve. We can help you identify the right next step."
      />
      <section className="section inner-section">
        <div className="site-container area-layout">
          <div className="area-main">
            <p className="eyebrow">HOW CAN WE HELP?</p>
            <h2>Share a few<br /><em>project details.</em></h2>
            <p className="detail-intro">We welcome enquiries about homes, businesses and larger sites. Include your town or county so we can confirm service availability and discuss any site-specific requirements.</p>
            <div className="area-benefits">
              <div><span>01</span><b>Choose a service</b><p>Solar, batteries, EV charging, CCTV, electric fencing or electrical work.</p></div>
              <div><span>02</span><b>Tell us where</b><p>Share the town or county and a little about the property.</p></div>
              <div><span>03</span><b>Plan the next step</b><p>We can discuss an assessment and a project-specific proposal.</p></div>
            </div>
          </div>
          <aside className="area-quote-card">
            <span className="area-card-icon" aria-hidden="true">✳</span>
            <p className="eyebrow">PROJECT ENQUIRIES</p>
            <h2>Tell us about<br />your plans.</h2>
            <p>Use the project form and we&apos;ll have the information needed to follow up.</p>
            {hasContactMethods ? (
              <div className="contact-methods" role="group" aria-label="Contact Fortran">
                {whatsAppHref && <a className="contact-method contact-method-whatsapp" href={whatsAppHref} target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>{settings.whatsapp}</strong></a>}
                {phoneHref && <a className="contact-method contact-method-phone" href={phoneHref}><span>Call</span><strong>{settings.phone}</strong></a>}
                {settings.email && <a className="contact-method contact-method-email" href={`mailto:${settings.email}`}><span>Email</span><strong>{settings.email}</strong></a>}
              </div>
            ) : (
              <p className="contact-details-pending">Direct phone, WhatsApp and email details will appear here when configured.</p>
            )}
            <Link className="button button-dark button-full" href="/quote">Go to the project form <span aria-hidden="true">↗</span></Link>
            <small>Kenya-wide enquiries · Availability confirmed by location</small>
          </aside>
        </div>
      </section>
    </>
  );
}
