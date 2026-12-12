import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solar, Electrical & Security FAQs",
  description: "Answers to common questions about solar, batteries, electric fencing, wiring, CCTV and other installation services in Kenya.",
};

export default async function FaqsPage() {
  const services = await getServices();
  const servicesWithFaqs = services.filter((service) => service.faqs?.length);

  return (
    <>
      <PageHero
        eyebrow="Helpful answers · Kenya"
        title="Good questions deserve clear answers."
        description="Browse common questions about planning an energy, electrical or security project. A site assessment is needed to confirm what is right for your property."
      />
      <section className="faq-section">
        <div className="site-container faq-layout">
          <div>
            <p className="eyebrow">BEFORE YOU GET STARTED</p>
            <h2>What would you<br /><em>like to know?</em></h2>
            <p>Answers are a starting point. Equipment compatibility, installation requirements and service availability are confirmed for each project.</p>
            <Link className="text-link" href="/quote">Tell us about your project <span aria-hidden="true">→</span></Link>
          </div>
          <div>
            {servicesWithFaqs.map((service) => (
              <section className="faq-service-group" key={service.slug}>
                <h3>{service.title}</h3>
                <div className="faq-list">
                  {service.faqs?.map((faq) => (
                    <details className="faq-item" key={faq.question}>
                      <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section className="closing-cta">
        <div className="site-container closing-cta-inner">
          <div><p className="eyebrow">NEED HELP WITH YOUR PROJECT?</p><h2>Let&apos;s find the<br /><em>right next step.</em></h2></div>
          <div className="closing-cta-action">
            <p>Share your requirements and request a project-specific review.</p>
            <Link className="button button-dark" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
