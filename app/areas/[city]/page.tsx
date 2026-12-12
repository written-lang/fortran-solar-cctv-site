import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { PortableContent } from "@/components/portable-content";
import { ProjectCard } from "@/components/project-card";
import { getArea, getAreas, getProjects, getServices, getSettings } from "@/lib/content";

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  return (await getAreas()).map((area) => ({ city: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const area = await getArea(city);
  if (!area) return { title: "Service area not found" };
  const placeName = area.slug === "kenya-wide" ? "Kenya" : area.city;
  return {
    title: area.seo?.title || `Electrical Engineering, Solar & Security Services in ${placeName}`,
    description: area.seo?.description || area.intro,
    robots: area.seo?.noIndex ? { index: false, follow: false } : undefined,
  };
}

export default async function ServiceAreaPage({ params }: Props) {
  const { city } = await params;
  const [area, projects, services, settings] = await Promise.all([
    getArea(city),
    getProjects(),
    getServices(),
    getSettings(),
  ]);
  if (!area) notFound();
  const isKenyaWide = area.slug === "kenya-wide";
  const placeName = isKenyaWide ? "Kenya" : area.city;
  const localProjects = area.featuredProjects?.length
    ? area.featuredProjects
    : isKenyaWide
      ? projects.slice(0, 3)
      : projects.filter((project) => project.city.toLowerCase() === area.city.toLowerCase()).slice(0, 3);
  const serviceUrls = area.services?.length
    ? area.services.map((service) => `/services/${service.slug}`)
    : services.map((service) => `/services/${service.slug}`);
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.businessName,
    description: area.intro,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://fortran.example"}/areas/${area.slug}`,
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    areaServed: isKenyaWide
      ? { "@type": "Country", name: "Kenya" }
      : { "@type": "City", name: area.city },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Services in ${placeName}`,
      itemListElement: services.filter((service) => serviceUrls.includes(`/services/${service.slug}`)).map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title },
      })),
    },
  };

  return (
    <>
      <JsonLd data={businessSchema} />
      <PageHero eyebrow={isKenyaWide ? "Installation coverage · Kenya" : `Local installation · ${area.region || "Kenya"}`} title={isKenyaWide ? "Energy and security systems across Kenya." : `${area.city}, made more energy smart.`} description={area.intro || `Solar, battery storage, electric fencing, electrical wiring and CCTV installations in ${placeName}.`} />
      <section className="section inner-section">
        <div className="site-container area-layout">
          <div className="area-main">
            <p className="eyebrow">{isKenyaWide ? "KENYA-WIDE PROJECT ENQUIRIES" : `PROJECT ENQUIRIES · ${area.city.toUpperCase()}`}</p>
            <h2>Good advice,<br /><em>close to home.</em></h2>
            <p className="detail-intro">Fortran welcomes enquiries for electrical engineering, solar PV, battery storage, EV charging, electric perimeter fencing, electrical wiring and CCTV projects across {placeName}{!isKenyaWide && area.region ? ` and ${area.region}` : ""}. Scope and service availability are confirmed after an initial review.</p>
            <PortableContent blocks={area.body} />
            <div className="area-benefits">
              <div><span>01</span><b>Start with your needs</b><p>Talk through your property, energy use or security concerns with our team.</p></div>
              <div><span>02</span><b>Get clear options</b><p>Compare a considered system design, proposed equipment and costs before deciding.</p></div>
              <div><span>03</span><b>Planned handover</b><p>Agreed system information and aftercare are covered as part of the project scope.</p></div>
            </div>
            <div className="area-service-links"><h3>Explore our services</h3>{services.filter((service) => serviceUrls.includes(`/services/${service.slug}`)).map((service) => <Link key={service.slug} href={`/services/${service.slug}`}><span>{service.title}</span><span aria-hidden="true">↗</span></Link>)}</div>
          </div>
          <aside className="area-quote-card"><span className="area-card-icon" aria-hidden="true">✳</span><p className="eyebrow">{isKenyaWide ? "SERVING KENYA" : `IN ${area.city}?`}</p><h2>Let&apos;s talk about<br />your project.</h2><p>Tell us what you&apos;d like to achieve and we&apos;ll review the right next step.</p><Link className="button button-dark button-full" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link><small>Project pricing follows technical review.</small></aside>
        </div>
      </section>
      {localProjects.length > 0 && <section className="section area-projects"><div className="site-container"><div className="section-heading section-heading-row"><div><p className="eyebrow">{isKenyaWide ? "EXAMPLE PROJECT PREVIEWS" : "LOCAL WORK"}</p><h2>{isKenyaWide ? <>Example projects across <em>Kenya.</em></> : <>Projects near <em>{area.city}.</em></>}</h2></div><Link className="text-link" href={isKenyaWide ? "/projects" : `/projects?city=${encodeURIComponent(area.city)}`}>{isKenyaWide ? "Explore projects" : "More local projects"} <span aria-hidden="true">→</span></Link></div><div className="projects-grid">{localProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></div></section>}
    </>
  );
}
