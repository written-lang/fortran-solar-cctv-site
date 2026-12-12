import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { PortableContent } from "@/components/portable-content";
import { getProject, getProjects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} | ${project.city} Project`,
    description: project.summary,
  };
}

const serviceLabels: Record<string, string> = {
  solar: "Solar PV",
  battery: "Battery storage",
  cctv: "CCTV & security",
  "ev-charger": "EV charging",
  "electric-fence": "Electric fencing",
  "electrical-wiring": "Electrical wiring",
  "electrical-engineering": "Electrical engineering",
  maintenance: "Maintenance",
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const specifications = [
    project.systemCapacityKwp ? { label: "Solar capacity", value: `${project.systemCapacityKwp} kWp` } : null,
    project.batteryCapacityKwh ? { label: "Battery storage", value: `${project.batteryCapacityKwh} kWh` } : null,
    project.cameraCount ? { label: "Camera system", value: `${project.cameraCount} cameras` } : null,
    { label: "Property", value: project.propertyType === "residential" ? "Residential" : project.propertyType === "commercial" ? "Commercial" : "Industrial" },
  ].filter((item): item is { label: string; value: string } => Boolean(item));

  return (
    <>
      <PageHero eyebrow="Project story" title={project.title} description={project.summary} image={project.coverImage?.url} imageAlt={project.coverImage?.alt || project.title} />
      <article className="section inner-section">
        <div className="site-container project-detail-layout">
          <div className="project-detail-main">
            {project.gallery?.length ? (
              <div className="project-gallery">
                {project.gallery.filter((photo): photo is { url: string; alt?: string } => Boolean(photo?.url)).map((photo, index) => (
                  <div className={`project-gallery-item${index === 0 ? " gallery-wide" : ""}`} key={`${photo?.url}-${index}`}>
                    <Image src={photo.url} alt={photo.alt || `${project.title} installation photo ${index + 1}`} fill sizes={index === 0 ? "(max-width: 760px) 100vw, 66vw" : "(max-width: 760px) 100vw, 33vw"} />
                  </div>
                ))}
              </div>
            ) : null}
            <div className="project-detail-copy">
              <p className="eyebrow">{project.isPreview ? "ILLUSTRATIVE EXAMPLE · NOT A FORTRAN INSTALL" : `${project.city}${project.region ? ` · ${project.region}` : ""}`}</p>
              <h2>A considered solution,<br /><em>from start to finish.</em></h2>
              <p className="detail-intro">{project.summary}</p>
              <PortableContent blocks={project.body} />
              <div className="project-service-tags">{project.serviceTypes.map((type) => <span className="tag" key={type}>{serviceLabels[type] ?? type}</span>)}</div>
            </div>
          </div>
          <aside className="project-spec-card">
            <p className="eyebrow">PROJECT OVERVIEW</p><h2>At a glance</h2>
            <dl>{specifications.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl>
            {!project.isPreview && project.completionDate && <p className="project-completion">Completed {new Date(project.completionDate).toLocaleDateString("en-KE", { month: "long", year: "numeric" })}</p>}
            {(project.hardware?.length ?? 0) > 0 && <div className="hardware-list"><h3>System components</h3><ul>{project.hardware?.map((item) => <li key={item}>{item}</li>)}</ul></div>}
            <Link className="button button-amber button-full" href="/quote">Plan your project <span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </article>
      <section className="project-bottom-cta"><div className="site-container"><div><p className="eyebrow eyebrow-light">YOUR SITE. YOUR REQUIREMENTS.</p><h2>Let&apos;s plan something<br /><em>that works for you.</em></h2></div><Link className="button button-amber" href="/quote">Request a site assessment <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}
