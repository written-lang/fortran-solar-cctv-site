import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Electrical, Solar & Security Project Portfolio",
  description: "Explore Fortran project case studies across electrical engineering, solar, backup systems and security installations in Kenya.",
};

type SearchParams = Promise<{ serviceType?: string; propertyType?: string; city?: string }>;

export default function ProjectsPage({ searchParams }: { searchParams: SearchParams }) {
  return <Suspense fallback={<section className="section inner-section"><div className="site-container">Loading projects…</div></section>}><ProjectsListing searchParams={searchParams} /></Suspense>;
}

async function ProjectsListing({ searchParams }: { searchParams: SearchParams }) {
  const [params, allProjects] = await Promise.all([searchParams, getProjects()]);
  const serviceType = params.serviceType || "";
  const propertyType = params.propertyType || "";
  const city = params.city || "";
  const projects = allProjects.filter((project) =>
    (!serviceType || project.serviceTypes.some((type) => type === serviceType)) &&
    (!propertyType || project.propertyType === propertyType) &&
    (!city || project.city.toLowerCase() === city.toLowerCase()),
  );
  const cities = Array.from(new Set(allProjects.map((project) => project.city))).sort();

  return (
    <>
      <PageHero eyebrow="Project portfolio" title="Site-specific engineering. Delivered with purpose." description="Browse project case studies and example concepts. Preview content is clearly labelled; verified Fortran installations will be published as they are approved." />
      <section className="section inner-section">
        <div className="site-container">
          <div className="portfolio-heading">
            <div><p className="eyebrow">THE PROJECT PORTFOLIO</p><h2>Each one <em>different.</em></h2></div>
            <p>Filter by system, property or location to see more of the work that interests you.</p>
          </div>
          <form className="project-filters" action="/projects">
            <label>Service
              <select name="serviceType" defaultValue={serviceType}>
                <option value="">All services</option>
                <option value="solar">Solar PV</option>
                <option value="battery">Battery storage</option>
                <option value="cctv">CCTV & security</option>
                <option value="ev-charger">EV charging</option>
                <option value="electric-fence">Electric fencing</option>
                <option value="electrical-wiring">Electrical wiring</option>
                <option value="electrical-engineering">Electrical engineering</option>
              </select>
            </label>
            <label>Property
              <select name="propertyType" defaultValue={propertyType}>
                <option value="">All properties</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="industrial">Industrial</option>
              </select>
            </label>
            <label>City
              <select name="city" defaultValue={city}>
                <option value="">All locations</option>
                {cities.map((name) => <option value={name} key={name}>{name}</option>)}
              </select>
            </label>
            <button className="button button-dark filter-button" type="submit">Show projects <span aria-hidden="true">→</span></button>
            {(serviceType || propertyType || city) && <Link className="clear-filters" href="/projects">Clear filters</Link>}
          </form>
          {projects.length ? (
            <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
          ) : (
            <div className="empty-state"><span aria-hidden="true">◎</span><h2>No projects match those filters yet.</h2><p>Try a different combination or browse every completed project.</p><Link className="button button-dark" href="/projects">Show all projects</Link></div>
          )}
        </div>
      </section>
    </>
  );
}
