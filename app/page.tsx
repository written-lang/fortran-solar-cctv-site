import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import { getProjects, getServices, getSettings, getTestimonials } from "@/lib/content";

const serviceIcons: Record<string, string> = {
  solar: "☼",
  battery: "◈",
  cctv: "◎",
  "electric-fence": "⌁",
  "electrical-wiring": "ϟ",
  "electrical-engineering": "ϟ",
  "ev-charger": "↯",
  maintenance: "✳",
};

const steps = [
  { number: "01", title: "Site and scope review", description: "Share your location, priorities and the existing conditions that shape the work." },
  { number: "02", title: "Engineering proposal", description: "Review a project-specific design, equipment selection, scope and commercial proposal." },
  { number: "03", title: "Installation and testing", description: "Work is coordinated to the agreed scope, site requirements and commissioning plan." },
  { number: "04", title: "Handover and support", description: "Receive the relevant system information and understand the agreed aftercare." },
];

export default async function Home() {
  const [services, projects, testimonials, settings] = await Promise.all([
    getServices(),
    getProjects(),
    getTestimonials(),
    getSettings(),
  ]);
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const shownProjects = featuredProjects.length ? featuredProjects : projects.slice(0, 3);
  const verifiedTestimonials = testimonials.filter((testimonial) => !testimonial.isPreview);
  const homeFaqs = services.flatMap((service) =>
    (service.faqs ?? []).map((faq) => ({ ...faq, serviceTitle: service.title })),
  ).slice(0, 4);
  const trustSignals = [
    { title: "Residential to industrial", text: "Solutions scoped to the site" },
    { title: "Engineering-led proposals", text: "Design and scope before pricing" },
    { title: "Integrated capabilities", text: "Electrical, energy and security" },
  ];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fortran.example";
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.businessName,
    description: "Electrical engineering, solar PV, battery storage, EV charging, electric fencing, electrical wiring and CCTV in Kenya.",
    url: siteUrl,
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    areaServed: settings.serviceRegions,
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, url: `${siteUrl}/services/${service.slug}` },
    })),
  };

  return (
    <>
      <JsonLd data={businessSchema} />
      <section className="home-hero">
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> ELECTRICAL ENGINEERING · SOLAR · SECURITY</p>
            <h1>Power and protection,<br /><em>engineered.</em></h1>
            <p className="hero-intro">Electrical engineering, solar and security systems for residential, commercial and industrial sites across Kenya.</p>
            <div className="hero-buttons">
              <Link className="button button-amber" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link>
              <Link className="button button-outline-light" href="/services">Explore our capabilities <span aria-hidden="true">→</span></Link>
            </div>
            <div className="hero-note"><span className="note-icon" aria-hidden="true">✳</span><span>Start with the site and the outcome you need.<br /><b>Get a proposal based on your requirements.</b></span></div>
          </div>
          <div className="hero-visual">
            <Image className="hero-photo" src="/images/electrical-engineering.jpg" alt="Illustrative photo of an electrician working at an electrical enclosure" fill priority sizes="(max-width: 900px) 100vw, 55vw" />
            <div className="hero-visual-shade" />
            <div className="hero-caption"><span className="caption-dot" /><span>Electrical site work · illustrative photo</span><span>KENYA</span></div>
            <div className="hero-float-card"><span className="float-icon" aria-hidden="true">↗</span><div><b>One coordinated team</b><small>Electrical, energy and security</small></div></div>
            <div className="sun-stamp" aria-hidden="true"><span>POWER<br />YOUR<br />POSSIBLE</span><svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="13" stroke="currentColor" strokeWidth="1.5"/><path d="M40 5v13m0 44v13M5 40h13m44 0h13M15.3 15.3l9.2 9.2m31 31 9.2 9.2m0-49.4-9.2 9.2m-31 31-9.2 9.2" stroke="currentColor" strokeWidth="1.5"/></svg></div>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="site-container hero-trust-row">
            {trustSignals.map((signal, index) => (
              <div className="hero-trust-item" key={signal.title}>
                <span className="hero-trust-number">0{index + 1}</span>
                <span><b>{signal.title}</b><small>{signal.text}</small></span>
              </div>
            ))}
            <a className="hero-trust-link" href="#services">Discover what we do <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="site-container">
          <div className="section-heading section-heading-row">
            <div><p className="eyebrow">ENGINEERING CAPABILITIES</p><h2>Electrical. Energy.<br /><em>Security.</em></h2></div>
            <p className="section-intro">A coordinated range of electrical engineering, solar, backup power and security services for homes, businesses and industrial sites.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
                <div className="service-card-image">
                  {service.heroImage?.url && <Image src={service.heroImage.url} alt={service.heroImage.alt || service.title} fill sizes="(max-width: 760px) 100vw, 33vw" />}
                  {!service._id && <span className="image-preview-label">Illustrative photo</span>}
                  <span className="service-icon" aria-hidden="true">{serviceIcons[service.serviceType] ?? "✳"}</span>
                  <span className="service-card-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="service-card-content">
                  <p className="eyebrow">{service.serviceType === "cctv" || service.serviceType === "electric-fence" ? "SECURITY SYSTEMS" : service.serviceType === "electrical-wiring" || service.serviceType === "electrical-engineering" ? "ELECTRICAL ENGINEERING" : service.serviceType === "battery" ? "ENERGY STORAGE" : service.serviceType === "ev-charger" ? "EV CHARGING" : service.serviceType === "maintenance" ? "SYSTEM SUPPORT" : "SOLAR POWER"}</p>
                  <h3>{service.title}</h3>
                  <p>{service.excerpt}</p>
                  <span className="text-link">Explore service <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="services-footnote"><span>Have a project to scope?</span><Link href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="section approach-section" id="our-approach">
        <div className="site-container">
          <div className="section-heading section-heading-row">
            <div><p className="eyebrow eyebrow-light">FROM BRIEF TO HANDOVER</p><h2>Clear scope.<br /><em>Coordinated delivery.</em></h2></div>
            <p className="section-intro">Technical and commercial details are established against the site and agreed project requirements before work begins.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => <article className="step-card" key={step.number}><span className="step-number">{step.number}</span><span className="step-line" /><h3>{step.title}</h3><p>{step.description}</p></article>)}
          </div>
          <div className="approach-cta"><p>Planning electrical, solar or security works?</p><Link className="button button-amber" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="section projects-section">
        <div className="site-container">
          <div className="section-heading section-heading-row">
            <div><p className="eyebrow">PROJECT PORTFOLIO</p><h2>Engineering for<br /><em>real requirements.</em></h2></div>
            <div className="section-side-link"><p>Preview cards are illustrative examples, not representations of Fortran installations. Verified case studies can be added from the CMS.</p><Link className="text-link" href="/projects">Explore project examples <span aria-hidden="true">→</span></Link></div>
          </div>
          <div className="projects-grid">{shownProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="site-container testimonial-inner">
          <div className="testimonial-aside"><p className="eyebrow eyebrow-light">{verifiedTestimonials.length ? "CUSTOMER EXPERIENCES" : "HOW WE APPROACH THE WORK"}</p><h2>{verifiedTestimonials.length ? <>Trusted by<br />our <em>customers.</em></> : <>Built around<br /><em>the site.</em></>}</h2><p>{verifiedTestimonials.length ? "Read feedback from customers who have agreed to share their experience." : "Good project decisions start with real site conditions, clear requirements and a transparent scope."}</p></div>
          <div className="testimonial-cards">
            {verifiedTestimonials.length > 0
              ? verifiedTestimonials.slice(0, 2).map((testimonial) => <figure className="testimonial-card" key={testimonial._id || testimonial.customerName}><div className="quote-mark" aria-hidden="true">“</div><blockquote>{testimonial.quote}</blockquote><figcaption><span className="avatar-mark">{testimonial.customerName.charAt(0)}</span><span><b>{testimonial.customerName}</b><small>{testimonial.city} · {testimonial.source}</small></span><span className="stars" aria-label={`${testimonial.rating} out of 5 stars`}>{"★".repeat(testimonial.rating)}</span></figcaption></figure>)
              : <>
                  <article className="testimonial-card"><p className="eyebrow">01 · SITE FIRST</p><h3>Understand the conditions</h3><p>Loads, access, existing infrastructure and the intended use help shape the right design.</p></article>
                  <article className="testimonial-card"><p className="eyebrow">02 · SCOPE CLEARLY</p><h3>Make decisions with context</h3><p>Equipment, installation scope, exclusions and handover requirements belong in the proposal.</p></article>
                  <article className="testimonial-card"><p className="eyebrow">03 · NO INVENTED CLAIMS</p><h3>Proof comes from real projects</h3><p>We will feature verified Fortran work and customer feedback here as it becomes available.</p></article>
                </>}
          </div>
        </div>
      </section>

      {homeFaqs.length > 0 && <section className="faq-section">
        <div className="site-container faq-layout">
          <div>
            <p className="eyebrow">HELPFUL ANSWERS</p>
            <h2>Good questions.<br /><em>Clear answers.</em></h2>
            <p>Explore common questions about planning an energy, electrical or security project in Kenya.</p>
            <Link className="text-link" href="/faqs">Browse all FAQs <span aria-hidden="true">→</span></Link>
          </div>
          <div className="faq-list">
            {homeFaqs.map((faq) => (
              <details className="faq-item" key={`${faq.serviceTitle}-${faq.question}`}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>}

      <section className="closing-cta">
        <div className="site-container closing-cta-inner">
          <div><p className="eyebrow">LET&apos;S MAKE A PLAN</p><h2>Your next step starts<br />with a <em>conversation.</em></h2></div>
          <div className="closing-cta-action"><p>Tell us what you&apos;re looking for. We&apos;ll review the requirements and confirm the next step for your site.</p><Link className="button button-dark" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link><small>Project pricing follows technical review.</small></div>
        </div>
      </section>
    </>
  );
}
