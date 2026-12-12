import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Electrical Engineering, Solar & Security Services",
  description: "Explore Fortran's electrical engineering, solar PV, battery storage, EV charging, electric fencing, electrical wiring and CCTV services in Kenya.",
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero eyebrow="Capabilities · Kenya" title="Electrical engineering, energy and security—one coordinated team." description="Project-specific design and installation for residential, commercial and industrial sites. Start with the work you need; we’ll confirm the scope after a site review." />
      <section className="section inner-section">
        <div className="site-container">
          <div className="services-list-grid">
            {services.map((service, index) => (
              <article className="service-list-card" key={service.slug}>
                <div className="service-list-image">
                  {service.heroImage?.url && <Image src={service.heroImage.url} alt={service.heroImage.alt || service.title} fill priority={index === 0} sizes="(max-width: 700px) 100vw, 50vw" />}
                  {!service._id && <span className="image-preview-label">Illustrative photo</span>}
                  <span>0{index + 1}</span>
                </div>
                <div className="service-list-copy">
                  <p className="eyebrow">{service.serviceType.replace("-", " ")}</p>
                  <h2>{service.title}</h2>
                  <p>{service.excerpt}</p>
                  <ul>{(service.benefits ?? []).slice(0, 3).map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}</ul>
                  <Link className="text-link" href={`/services/${service.slug}`}>Explore {service.title.toLowerCase()} <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
