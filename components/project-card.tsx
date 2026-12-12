import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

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

export function ProjectCard({ project }: { project: Project }) {
  const specs = [
    project.systemCapacityKwp ? `${project.systemCapacityKwp} kWp solar` : null,
    project.batteryCapacityKwh ? `${project.batteryCapacityKwh} kWh storage` : null,
    project.cameraCount ? `${project.cameraCount} cameras` : null,
  ].filter(Boolean);

  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-image-link" aria-label={`View ${project.title}`}>
        <div className="project-image-wrap">
          {project.coverImage?.url && (
            <Image src={project.coverImage.url} alt={project.coverImage.alt || project.title} fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
          )}
          <span className="project-image-arrow" aria-hidden="true">↗</span>
        </div>
      </Link>
      <div className="project-card-body">
        <div className="tag-row">
          {project.isPreview && <span className="tag preview-tag">Illustrative example · not a Fortran install</span>}
          <span className="tag">{project.propertyType}</span>
          {project.serviceTypes.slice(0, 2).map((type) => <span className="tag tag-soft" key={type}>{serviceLabels[type] ?? type}</span>)}
        </div>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        {specs.length > 0 && <div className="project-specs">{specs.map((spec) => <span key={spec}>{spec}</span>)}</div>}
        <div className="project-card-foot"><span>{project.isPreview ? "Example concept" : `${project.city}${project.region ? `, ${project.region}` : ""}`}</span><Link href={`/projects/${project.slug}`} aria-label={`Read ${project.title} case study`}>View project <span aria-hidden="true">→</span></Link></div>
      </div>
    </article>
  );
}
