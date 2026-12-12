import { groq } from "next-sanity";

const imageUrl = `"url": asset->url`;

export const servicesQuery = groq`
  *[_type == "service"] | order(title asc) {
    _id, title, "slug": slug.current, serviceType, excerpt,
    "heroImage": heroImage { ${imageUrl}, alt },
    benefits, hardwareTiers, comparison, warranties, faqs,
    "seo": seo { title, description, noIndex }
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, serviceType, excerpt,
    "heroImage": heroImage { ${imageUrl}, alt },
    body, benefits, hardwareTiers, comparison, warranties, faqs,
    "seo": seo { title, description, noIndex }
  }
`;

export const projectsQuery = groq`
  *[_type == "project"] | order(publishedAt desc) {
    _id, title, "slug": slug.current, summary, serviceTypes,
    propertyType, city, region, completionDate, systemCapacityKwp,
    batteryCapacityKwh, cameraCount, hardware,
    "coverImage": coverImage { ${imageUrl}, alt },
    "gallery": gallery[] { ${imageUrl}, alt },
    featured, publishedAt
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, summary, body, serviceTypes,
    propertyType, city, region, completionDate, systemCapacityKwp,
    batteryCapacityKwh, cameraCount, hardware,
    "coverImage": coverImage { ${imageUrl}, alt },
    "gallery": gallery[] { ${imageUrl}, alt },
    publishedAt
  }
`;

export const serviceAreasQuery = groq`
  *[_type == "serviceArea"] | order(city asc) {
    _id, city, "slug": slug.current, region, intro, body,
    "services": services[]-> { title, "slug": slug.current, serviceType },
    "featuredProjects": featuredProjects[]-> {
      title, "slug": slug.current, summary, city, region,
      serviceTypes, propertyType, systemCapacityKwp, cameraCount,
      "coverImage": coverImage { ${imageUrl}, alt }
    },
    "seo": seo { title, description, noIndex }
  }
`;

export const serviceAreaBySlugQuery = groq`
  *[_type == "serviceArea" && slug.current == $slug][0] {
    _id, city, "slug": slug.current, region, intro, body,
    "services": services[]-> { title, "slug": slug.current, serviceType },
    "featuredProjects": featuredProjects[]-> {
      title, "slug": slug.current, summary, city, region,
      serviceTypes, propertyType, systemCapacityKwp, cameraCount,
      "coverImage": coverImage { ${imageUrl}, alt }
    },
    "seo": seo { title, description, noIndex }
  }
`;

export const testimonialsQuery = groq`
  *[_type == "testimonial" && featured == true] | order(reviewDate desc) {
    _id, customerName, quote, rating, city, source, reviewDate
  }
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    businessName, legalName, siteUrl, phone, whatsapp, email, address,
    serviceRegions, trustSignals,
    "logo": logo.asset->url,
    "defaultSeo": defaultSeo { title, description, "shareImage": shareImage.asset->url }
  }
`;
