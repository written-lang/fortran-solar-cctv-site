import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getServices, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Fortran | Electrical Engineering & Energy",
  description: "Learn how Fortran approaches electrical engineering, solar and security projects for residential, commercial and industrial sites in Kenya.",
};

const approach = [
  { number: "01", title: "Understand the site", description: "We begin with your property, priorities, existing systems and the outcome you want." },
  { number: "02", title: "Design a practical solution", description: "We outline suitable equipment and project scope for a project-specific proposal." },
  { number: "03", title: "Coordinate the installation", description: "Once the scope is agreed, the work is scheduled around site requirements and your availability." },
  { number: "04", title: "Handover and support", description: "We explain system operation, monitoring and the support options available after installation." },
];

export default async function AboutPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);

  return (
    <>
      <PageHero
        eyebrow="About us · Kenya"
        title="One partner for energy, electrical and security projects."
        description="Fortran supports residential, commercial and industrial projects with electrical engineering, solar, energy storage and security systems."
      />
      <section className="section inner-section">
        <div className="site-container area-layout">
          <div className="area-main">
            <p className="eyebrow">A THOUGHTFUL, COORDINATED APPROACH</p>
            <h2>Designed around<br /><em>your property.</em></h2>
            <p className="detail-intro">
              Electrical engineering, solar, batteries and security systems each have different requirements. We start by understanding the site, existing infrastructure and intended outcomes, then help define the work in a clear sequence.
            </p>
            <p className="detail-intro">
              Fortran welcomes enquiries across Kenya. Service availability, equipment, pricing and installation scope are confirmed for each location and project.
            </p>
            <div className="area-benefits">
              <div><span>01</span><b>Clear recommendations</b><p>Options are connected to your goals and site requirements.</p></div>
              <div><span>02</span><b>Coordinated services</b><p>Related energy, wiring and security work can be discussed together.</p></div>
              <div><span>03</span><b>Practical handover</b><p>Understand the system and next steps once installation is complete.</p></div>
            </div>
          </div>
          <aside className="area-quote-card">
            <span className="area-card-icon" aria-hidden="true">✳</span>
            <p className="eyebrow">SERVING {settings.serviceRegions.join(", ")}</p>
            <h2>Tell us what<br />you&apos;re planning.</h2>
            <p>Share a few details and we&apos;ll help you work out a sensible next step.</p>
            <Link className="button button-dark button-full" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link>
            <small>Project pricing follows technical review.</small>
          </aside>
        </div>
      </section>
      <section className="section approach-section" id="our-approach">
        <div className="site-container">
          <div className="section-heading">
            <p className="eyebrow eyebrow-light">FROM FIRST CONVERSATION TO HANDOVER</p>
            <h2>A clear path<br /><em>through the project.</em></h2>
          </div>
          <div className="steps-grid">
            {approach.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span><span className="step-line" />
                <h3>{step.title}</h3><p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="site-container section-heading section-heading-row">
          <div><p className="eyebrow">OUR EXPERTISE</p><h2>Explore the<br /><em>services we offer.</em></h2></div>
          <div className="area-service-links">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                <span>{service.title}</span><span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
