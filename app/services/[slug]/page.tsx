import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { PortableContent } from "@/components/portable-content";
import { formatKes } from "@/lib/currency";
import { getService, getServices } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.seo?.title || `${service.title} in Kenya`,
    description: service.seo?.description || service.excerpt,
    robots: service.seo?.noIndex ? { index: false, follow: false } : undefined,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<section className="section inner-section"><div className="site-container">Loading service details...</div></section>}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow="Our services" title={service.title} description={service.excerpt} image={service.heroImage?.url} imageAlt={service.heroImage?.alt || service.title} imageCaption={!service._id ? "Illustrative image" : undefined} />
      <section className="section inner-section">
        <div className="site-container service-detail-layout">
          <div className="service-detail-main">
            <p className="eyebrow">SITE-SPECIFIC ENGINEERING</p>
            <h2>Planned around<br /><em>the requirements.</em></h2>
            <p className="detail-intro">{service.excerpt} We start by understanding the site, existing infrastructure and intended outcome, then work through a clear project scope.</p>
            <PortableContent blocks={service.body} />
            <div className="benefit-grid">{(service.benefits ?? []).map((benefit, index) => <div className="benefit-card" key={benefit}><span>0{index + 1}</span><p>{benefit}</p></div>)}</div>
            {(service.hardwareTiers?.length ?? 0) > 0 && <section className="detail-block"><p className="eyebrow">SYSTEM OPTIONS</p><h2>Hardware to fit<br /><em>your priorities.</em></h2><div className="hardware-tier-grid">{service.hardwareTiers?.map((tier) => <article className="hardware-tier-card" key={tier.name}><p className="eyebrow">{tier.name}</p><p>{tier.description}</p>{typeof tier.startingPrice === "number" && <div className="tier-price"><small>Indicative from</small><b>{formatKes(tier.startingPrice)}</b></div>}<ul>{(tier.features ?? []).map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul></article>)}</div></section>}
            {service.comparison && <section className="detail-block"><p className="eyebrow">COMPARE OPTIONS</p><h2>Find the right <em>fit.</em></h2><div className="comparison-wrap"><table className="comparison-table"><thead><tr><th>Feature</th>{service.comparison.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{service.comparison.rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{service.comparison?.columns.map((column, index) => <td key={`${row.label}-${column}`}>{row.values[index] || "—"}</td>)}</tr>)}</tbody></table></div></section>}
            {(service.warranties?.length ?? 0) > 0 && <section className="detail-block"><p className="eyebrow">PEACE OF MIND</p><h2>Warranty details,<br /><em>made clear.</em></h2><div className="warranty-list">{service.warranties?.map((warranty) => <div className="warranty-row" key={warranty.item}><span className="warranty-icon" aria-hidden="true">✓</span><div><h3>{warranty.item}</h3><p>{warranty.details}</p></div><b>{warranty.duration}</b></div>)}</div></section>}
          </div>
          <aside className="service-sidebar">
            <div className="sidebar-card">
              <p className="eyebrow">YOUR NEXT STEP</p><h2>Let&apos;s review<br />your requirements.</h2><p>Share your project details for a site-specific assessment and proposal.</p>
              <Link className="button button-dark button-full" href={`/quote?service=${service.serviceType}`}>Request a site assessment <span aria-hidden="true">↗</span></Link>
              <span className="sidebar-assurance">Project pricing follows technical review.</span>
            </div>
            <div className="sidebar-note"><span aria-hidden="true">✳</span><p><b>Every property is different.</b> A proper survey confirms system suitability, final equipment and costs.</p></div>
          </aside>
        </div>
      </section>
      <section className="faq-section">
        <div className="site-container faq-layout">
          <div><p className="eyebrow">GOOD TO KNOW</p><h2>Questions,<br /><em>answered.</em></h2><p>Still have a question? We&apos;re happy to talk through your project and the details that matter to you.</p><Link className="text-link" href="/quote">Ask us about your project <span aria-hidden="true">→</span></Link></div>
          <FaqList faqs={service.faqs ?? []} />
        </div>
      </section>
    </>
  );
}
