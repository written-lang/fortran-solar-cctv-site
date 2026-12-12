import { createClient } from "next-sanity";
import {
  projectBySlugQuery,
  projectsQuery,
  serviceAreaBySlugQuery,
  serviceAreasQuery,
  serviceBySlugQuery,
  servicesQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from "@/lib/queries";

export type ServiceType = "solar" | "battery" | "cctv" | "ev-charger" | "electric-fence" | "electrical-wiring" | "electrical-engineering" | "maintenance";
export type ImageAsset = { url: string; alt?: string } | null;
export type HardwareTier = {
  name: string;
  description?: string;
  features?: string[];
  startingPrice?: number;
};
export type Faq = { question: string; answer: string };
export type PortableBlock = {
  _key?: string;
  _type: string;
  style?: string;
  children?: { _key?: string; _type: string; text?: string }[];
};

export type Service = {
  _id?: string;
  title: string;
  slug: string;
  serviceType: ServiceType;
  excerpt: string;
  heroImage: ImageAsset;
  benefits?: string[];
  hardwareTiers?: HardwareTier[];
  comparison?: { columns: string[]; rows: { label: string; values: string[] }[] } | null;
  warranties?: { item: string; duration: string; details?: string }[];
  faqs?: Faq[];
  body?: PortableBlock[];
  seo?: { title?: string; description?: string; noIndex?: boolean };
};

export type Project = {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  serviceTypes: ServiceType[];
  propertyType: "residential" | "commercial" | "industrial";
  city: string;
  region?: string;
  completionDate?: string;
  systemCapacityKwp?: number;
  batteryCapacityKwh?: number;
  cameraCount?: number;
  hardware?: string[];
  coverImage: ImageAsset;
  gallery?: ImageAsset[];
  body?: PortableBlock[];
  featured?: boolean;
  publishedAt?: string;
  isPreview?: boolean;
};

export type ServiceArea = {
  _id?: string;
  city: string;
  slug: string;
  region?: string;
  intro?: string;
  body?: PortableBlock[];
  services?: Pick<Service, "title" | "slug" | "serviceType">[];
  featuredProjects?: Project[];
  seo?: { title?: string; description?: string; noIndex?: boolean };
};

export type Testimonial = {
  _id?: string;
  customerName: string;
  quote: string;
  rating: number;
  city?: string;
  source?: string;
  isPreview?: boolean;
};

export type SiteSettings = {
  businessName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  serviceRegions: string[];
  trustSignals: { label: string; value: string; url?: string }[];
  defaultSeo?: { title?: string; description?: string };
};

const image = (url: string, alt: string): ImageAsset => ({ url, alt });
const electricalImage = image(
  "/images/electrical-engineering.jpg",
  "Illustrative photo of an electrician working at an electrical enclosure",
);
const solarImage = image(
  "/images/solar-array.jpg",
  "Illustrative photo of solar photovoltaic panels installed in an open field",
);
const batteryImage = image(
  "/images/battery-switchboard.jpg",
  "Illustrative photo of residential battery storage integrated with a main switchboard",
);
const securityImage = image(
  "/images/security-camera.jpg",
  "Illustrative photo of wall-mounted CCTV cameras monitoring an urban street",
);

export const fallbackServices: Service[] = [
  {
    title: "Electrical engineering",
    slug: "electrical-engineering",
    serviceType: "electrical-engineering",
    excerpt: "Electrical design, installations and upgrades planned around the building, equipment and operational requirements.",
    heroImage: electricalImage,
    benefits: ["Project scope based on site and load requirements", "Electrical work coordinated with solar and backup power", "Testing and handover requirements discussed before work starts"],
    hardwareTiers: [
      { name: "Electrical installations", description: "New electrical works scoped to the property and project requirements.", features: ["Site and load review", "Installation scope and material schedule", "Testing and handover plan"] },
      { name: "Upgrades and integration", description: "Electrical upgrades coordinated with existing services and new systems.", features: ["Existing installation assessment", "System integration review", "Phased work planning where required"] },
      { name: "Commercial and industrial", description: "Project-specific electrical engineering for operational and commercial environments.", features: ["Operational requirements review", "Site-specific design coordination", "Commissioning scope defined in proposal"] },
    ],
    comparison: {
      columns: ["New installation", "Upgrade", "Commercial / industrial"],
      rows: [
        { label: "Existing installation review", values: ["As applicable", "Included", "Included"] },
        { label: "Load and site requirements", values: ["Included", "Included", "Included"] },
        { label: "Commissioning scope", values: ["In proposal", "In proposal", "Project-specific"] },
      ],
    },
    warranties: [],
    faqs: [
      { question: "What electrical engineering work can you discuss?", answer: "We can review electrical installations, upgrades and works coordinated with solar, backup power and security. The detailed scope depends on the site and project." },
      { question: "Do you work on industrial and commercial sites?", answer: "We welcome enquiries for residential, commercial and industrial sites. Availability, technical requirements and project scope are confirmed after an initial review." },
      { question: "Can you provide a fixed price from this online form?", answer: "No. Electrical work needs a project-specific assessment of the existing installation, loads, access and materials before a reliable proposal can be prepared." },
    ],
  },
  {
    title: "Solar panel installation",
    slug: "solar-panels",
    serviceType: "solar",
    excerpt: "Plan solar generation around your site's electrical load, available space and operating requirements.",
    heroImage: solarImage,
    benefits: ["Reduce reliance on grid electricity", "Monitor generation from your phone", "Expandable with battery storage"],
    hardwareTiers: [
      { name: "Solar PV", description: "A system designed around the roof, site conditions and the property's energy use.", features: ["PV module selection", "Inverter and protection design", "Generation monitoring options"] },
      { name: "Solar with storage", description: "Solar and battery equipment considered together for the site's needs.", features: ["PV and storage sizing", "Hybrid or AC-coupled options", "Energy management options"] },
      { name: "Commercial solar", description: "A project-specific system assessment for business and larger property requirements.", features: ["Load and roof review", "Phased installation options", "Project-specific commissioning scope"] },
    ],
    comparison: {
      columns: ["Essential", "Plus", "Complete"],
      rows: [
        { label: "Solar panels", values: ["Efficient", "Premium options", "Premium options"] },
        { label: "Smart monitoring", values: ["Included", "Included", "Included"] },
        { label: "Battery storage", values: ["Optional", "Ready to add", "Included"] },
      ],
    },
    warranties: [
      { item: "Solar panels", duration: "Product warranty varies by model", details: "We confirm the exact manufacturer warranty with your system design." },
      { item: "Inverter", duration: "Manufacturer-backed", details: "Warranty terms depend on the selected hardware." },
      { item: "Installation", duration: "Discussed in your proposal", details: "Your written proposal sets out workmanship cover and aftercare." },
    ],
    faqs: [
      { question: "Will solar panels work on a cloudy day?", answer: "Yes. Panels still generate electricity in diffuse daylight, although output is lower than in direct sunshine." },
      { question: "Can I add a battery later?", answer: "Often, yes. We can specify a battery-ready system or design storage into the installation from the start." },
      { question: "How do you size a solar system?", answer: "We consider your electricity use, roof orientation and space, shading, and plans such as adding an EV." },
    ],
  },
  {
    title: "Home battery storage",
    slug: "home-batteries",
    serviceType: "battery",
    excerpt: "Store energy for later and choose when to use power from your solar panels or a suitable tariff.",
    heroImage: batteryImage,
    benefits: ["Use more of the energy you generate", "Shift usage to suit your energy plan", "Keep an eye on storage in an app"],
    hardwareTiers: [
      { name: "Home storage", description: "Storage options assessed against household usage and system compatibility.", features: ["Capacity matched to usage", "Solar and grid charging options", "Monitoring options"] },
      { name: "Business storage", description: "Storage options reviewed against operating patterns and site requirements.", features: ["Load profile review", "System integration assessment", "Project-specific operating strategy"] },
      { name: "Backup power", description: "Backup configuration assessed against essential loads and required autonomy.", features: ["Critical load review", "Backup circuit planning", "Changeover and safety scope"] },
    ],
    comparison: {
      columns: ["Compact", "Everyday", "High capacity"],
      rows: [
        { label: "Capacity", values: ["Smaller homes", "Typical households", "Higher usage"] },
        { label: "App monitoring", values: ["Included", "Included", "Included"] },
        { label: "Expandable", values: ["Selected models", "Yes", "Yes"] },
      ],
    },
    warranties: [
      { item: "Battery", duration: "Manufacturer-backed", details: "Model warranty and throughput terms are listed in your proposal." },
      { item: "Installation", duration: "Discussed in your proposal", details: "Your written proposal sets out workmanship cover and aftercare." },
    ],
    faqs: [
      { question: "Do I need solar panels to have a battery?", answer: "No. Some batteries can charge from the grid on a suitable tariff, though compatibility varies by system." },
      { question: "How much battery capacity do I need?", answer: "The right size depends on your evening usage, solar generation, tariff, and whether backup is a priority." },
      { question: "Can a battery power my home in a power cut?", answer: "Only systems configured for backup provide this, and the backed-up circuits and available power depend on the equipment." },
    ],
  },
  {
    title: "CCTV & smart security",
    slug: "cctv-security",
    serviceType: "cctv",
    excerpt: "See what matters with professionally planned cameras, clear recording, and secure remote access.",
    heroImage: securityImage,
    benefits: ["Clear coverage planned for your property", "Local NVR recording options", "Secure viewing from your devices"],
    hardwareTiers: [
      { name: "Property coverage", description: "Camera locations planned around entrances and priority areas.", features: ["Coverage and lighting review", "Recorder options", "Secure remote viewing setup"] },
      { name: "Business security", description: "A scalable recording and camera plan for business sites.", features: ["Site-specific camera plan", "Recording retention requirements", "User access and handover"] },
      { name: "Integrated security", description: "CCTV considered alongside access and perimeter security.", features: ["Camera and access coordination", "Perimeter and lighting review", "Phased installation options"] },
    ],
    comparison: {
      columns: ["Essentials", "Enhanced", "Commercial"],
      rows: [
        { label: "Camera planning", values: ["Key entrances", "Wider coverage", "Site-specific"] },
        { label: "Recording", values: ["NVR options", "Expanded storage", "Scalable NVR"] },
        { label: "Remote viewing", values: ["Included", "Included", "Configured users"] },
      ],
    },
    warranties: [
      { item: "Cameras and recorder", duration: "Manufacturer-backed", details: "Warranty terms depend on selected equipment." },
      { item: "Installation", duration: "Discussed in your proposal", details: "Your written proposal sets out workmanship cover and aftercare." },
    ],
    faqs: [
      { question: "Can I view my cameras when I am away?", answer: "Yes. We can configure secure remote access through the camera or recorder manufacturer's app." },
      { question: "How long are recordings kept?", answer: "Retention depends on the number of cameras, recording quality, storage capacity, and recording settings." },
      { question: "Can you help plan camera positions?", answer: "Yes. A site assessment helps balance useful coverage, privacy, lighting, and network access." },
    ],
  },
  {
    title: "Smart EV charging",
    slug: "ev-chargers",
    serviceType: "ev-charger",
    excerpt: "Charge your electric vehicle at home with a smart charger planned around your parking, supply and routine.",
    heroImage: electricalImage,
    benefits: ["Convenient charging at home", "Smart scheduling options", "Designed for your vehicle and supply"],
    hardwareTiers: [
      { name: "Home charging", description: "Charger selection reviewed against vehicle, parking and electrical supply.", features: ["Supply and cable route review", "Smart charging options", "Load management assessment"] },
      { name: "Solar-integrated", description: "EV charging considered alongside compatible solar and storage.", features: ["Solar compatibility review", "Charging schedules", "Energy management options"] },
      { name: "Multi-vehicle", description: "Charging layout designed around vehicles, parking and site capacity.", features: ["Multiple charger assessment", "Load sharing options", "Supply upgrade review"] },
    ],
    comparison: {
      columns: ["Connected", "Solar smart", "Dual charge"],
      rows: [
        { label: "Smart scheduling", values: ["Included", "Included", "Included"] },
        { label: "Solar integration", values: ["Optional", "Supported", "Supported"] },
        { label: "Two vehicles", values: ["—", "—", "Designed for"] },
      ],
    },
    warranties: [{ item: "Charger and installation", duration: "Manufacturer-backed", details: "Equipment and workmanship cover are confirmed in your proposal." }],
    faqs: [
      { question: "Can an EV charger use surplus solar?", answer: "Some smart chargers can coordinate charging with compatible solar systems. Compatibility is confirmed during design." },
      { question: "Will my home need an electrical upgrade?", answer: "Not always. We assess your existing supply and discuss any upgrades or load management before installation." },
    ],
  },
  {
    title: "Solar & CCTV maintenance",
    slug: "system-maintenance",
    serviceType: "maintenance",
    excerpt: "Keep your energy and security systems working as expected with practical checks, support and maintenance.",
    heroImage: securityImage,
    benefits: ["Help troubleshoot system issues", "Check system operation and settings", "Keep equipment and monitoring up to date"],
    hardwareTiers: [
      { name: "System check", description: "A focused check of system operation and reported concerns.", features: ["Initial system review", "Performance and settings check", "Clear next-step advice"] },
      { name: "Planned care", description: "Scheduled maintenance for ongoing system support.", features: ["Agreed inspection schedule", "System health review", "Service summary"] },
    ],
    comparison: null,
    warranties: [],
    faqs: [
      { question: "Can you maintain a system you did not install?", answer: "In many cases, yes. We first confirm the equipment, access and availability of documentation." },
      { question: "How often should a system be checked?", answer: "It depends on the equipment and manufacturer guidance. We can recommend a suitable schedule after reviewing your system." },
    ],
  },
  {
    title: "Electric perimeter fencing",
    slug: "electric-fencing",
    serviceType: "electric-fence",
    excerpt: "Add a visible perimeter deterrent with electric fencing planned for your site, access points and wider security setup.",
    heroImage: securityImage,
    benefits: ["Site-specific perimeter planning", "Options for commercial and rural properties", "Can be coordinated with CCTV and access systems"],
    hardwareTiers: [
      { name: "Defined perimeter", description: "A site assessment and electric fence proposal for a defined boundary.", features: ["Site and boundary review", "Perimeter layout proposal", "Safety and signage considerations"] },
      { name: "Complex site", description: "An expanded design for larger or more complex site boundaries.", features: ["Extended perimeter planning", "Access-point coordination", "System handover scope"] },
      { name: "Integrated security", description: "Perimeter fencing considered alongside other site security.", features: ["CCTV coordination", "Access and gate review", "Joined-up system proposal"] },
    ],
    comparison: {
      columns: ["Essentials", "Enhanced", "Integrated"],
      rows: [
        { label: "Site assessment", values: ["Defined boundary", "Larger site", "Whole-site review"] },
        { label: "Access points", values: ["Reviewed", "Coordinated", "Integrated planning"] },
        { label: "CCTV coordination", values: ["Optional", "Optional", "Included in design"] },
      ],
    },
    warranties: [
      { item: "Fence equipment", duration: "Manufacturer-backed", details: "Product cover depends on selected equipment and is detailed in your proposal." },
      { item: "Installation", duration: "Discussed in your proposal", details: "The site survey and proposal set out installation scope and aftercare." },
    ],
    faqs: [
      { question: "Which properties are suitable for electric perimeter fencing?", answer: "Suitability depends on the boundary, access, surrounding land use and applicable safety requirements. A site assessment is needed before recommending a system." },
      { question: "Do you assess safety and signage requirements?", answer: "Yes. The proposal considers relevant safety, warning-signage and site requirements as part of the design." },
      { question: "Can electric fencing work with CCTV?", answer: "It can be planned alongside CCTV and access control so the overall site security approach is considered together." },
    ],
  },
  {
    title: "Electrical wiring & upgrades",
    slug: "electrical-wiring",
    serviceType: "electrical-wiring",
    excerpt: "Practical wiring and electrical upgrades for new equipment, additional points and connected home or business systems.",
    heroImage: electricalImage,
    benefits: ["Wiring planned around the job and property", "Support for new equipment and system upgrades", "Clear scope before installation begins"],
    hardwareTiers: [
      { name: "Additional points", description: "New or relocated power and lighting points.", features: ["Scope and access review", "Point locations agreed", "Installation proposal"] },
      { name: "Circuit upgrades", description: "Electrical work for a new appliance or system.", features: ["Existing supply assessment", "Circuit requirements reviewed", "Options for load management"] },
      { name: "Connected systems", description: "Wiring coordinated with solar, EV or security installations.", features: ["Multi-system planning", "Equipment and cable routes reviewed", "Joined-up project schedule"] },
    ],
    comparison: {
      columns: ["Additional points", "Circuit upgrades", "Connected systems"],
      rows: [
        { label: "Typical scope", values: ["Power or lighting points", "New or upgraded circuit", "System-specific wiring"] },
        { label: "Supply assessment", values: ["As required", "Included", "Included"] },
        { label: "Other system coordination", values: ["Optional", "Optional", "Included in design"] },
      ],
    },
    warranties: [
      { item: "Electrical work", duration: "Set out in your proposal", details: "The written scope explains applicable certification and workmanship cover for the work." },
    ],
    faqs: [
      { question: "Can you add wiring as part of a solar or CCTV installation?", answer: "Yes. We can review related wiring requirements alongside a solar, EV charging or security project." },
      { question: "Can you estimate wiring work without a survey?", answer: "Reliable pricing requires a project-specific assessment. Access, existing wiring, circuit requirements and finishes can change the final scope." },
      { question: "Do you work across property types?", answer: "We welcome enquiries for residential, commercial and industrial properties, subject to a review of the site and work required." },
    ],
  },
];

export const fallbackProjects: Project[] = [
  {
    title: "Solar and storage for a family home",
    slug: "solar-storage-family-home",
    summary: "A roof-matched solar array and modular battery planned around a busy household's daytime and evening use.",
    serviceTypes: ["solar", "battery"],
    propertyType: "residential",
    city: "Nairobi",
    region: "Nairobi County",
    completionDate: "2025-08-14",
    systemCapacityKwp: 6.4,
    batteryCapacityKwh: 9.6,
    hardware: ["High-efficiency PV modules", "Hybrid inverter", "Modular home battery"],
    coverImage: solarImage,
    gallery: [solarImage, batteryImage],
    featured: true,
    publishedAt: "2025-08-14",
    isPreview: true,
  },
  {
    title: "Perimeter CCTV for a local workshop",
    slug: "workshop-perimeter-cctv",
    summary: "A recorder-based camera system designed to cover customer access, loading areas, and out-of-hours activity.",
    serviceTypes: ["cctv"],
    propertyType: "commercial",
    city: "Mombasa",
    region: "Mombasa County",
    completionDate: "2025-06-02",
    cameraCount: 8,
    hardware: ["4K IP cameras", "Network video recorder", "Remote viewing setup"],
    coverImage: securityImage,
    gallery: [securityImage],
    featured: true,
    publishedAt: "2025-06-02",
    isPreview: true,
  },
  {
    title: "Solar generation for a rural home",
    slug: "rural-home-solar",
    summary: "A solar PV installation designed to make good use of an open roof and a home's daytime electricity demand.",
    serviceTypes: ["solar"],
    propertyType: "residential",
    city: "Nakuru",
    region: "Nakuru County",
    completionDate: "2025-03-19",
    systemCapacityKwp: 5.2,
    hardware: ["All-black PV modules", "Smart inverter", "Energy monitoring"],
    coverImage: solarImage,
    featured: true,
    publishedAt: "2025-03-19",
    isPreview: true,
  },
];

export const fallbackAreas: ServiceArea[] = [
  { city: "Kenya", slug: "kenya-wide", region: "Kenya", intro: "Fortran welcomes enquiries across Kenya for electrical engineering, solar, battery storage, EV charging, electric fencing, electrical wiring and CCTV. Confirm availability for your county when you enquire." },
];

export const fallbackTestimonials: Testimonial[] = [
  { customerName: "Homeowner, Nairobi", quote: "The options were explained clearly and the installation team kept us informed throughout. The monitoring app made it easy to understand how the system was performing.", rating: 5, city: "Nairobi", source: "Illustrative preview", isPreview: true },
  { customerName: "Business owner, Mombasa", quote: "We now have a clear view of the areas that matter to our team. The system was planned around how the site is actually used.", rating: 5, city: "Mombasa", source: "Illustrative preview", isPreview: true },
];

export const fallbackSettings: SiteSettings = {
  businessName: "Fortran",
  phone: "",
  whatsapp: "",
  email: "",
  address: "Kenya-wide service coverage",
  serviceRegions: ["Kenya"],
  trustSignals: [
    { label: "Thoughtful design", value: "Built around your property" },
    { label: "Clear proposals", value: "No-obligation assessment" },
    { label: "Aftercare", value: "Support beyond installation" },
  ],
};

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const client = projectId && dataset
  ? createClient({
      projectId,
      dataset,
      apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01",
      useCdn: true,
      perspective: "published",
    })
  : null;

async function fetchSanity<T>(query: string, fallback: T, params?: Record<string, string>) {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(query, params ?? {}, { next: { revalidate: 60 } });
  } catch (error) {
    console.warn("Sanity content fetch failed; using preview content.", error);
    return fallback;
  }
}

export async function getServices() {
  const result = await fetchSanity<Service[]>(servicesQuery, []);
  return result.length ? result : fallbackServices;
}

export async function getService(slug: string) {
  const result = await fetchSanity<Service | null>(serviceBySlugQuery, null, { slug });
  return result ?? fallbackServices.find((service) => service.slug === slug) ?? null;
}

export async function getProjects() {
  const result = await fetchSanity<Project[]>(projectsQuery, []);
  return result.length ? result : fallbackProjects;
}

export async function getProject(slug: string) {
  const result = await fetchSanity<Project | null>(projectBySlugQuery, null, { slug });
  return result ?? fallbackProjects.find((project) => project.slug === slug) ?? null;
}

export async function getAreas() {
  const result = await fetchSanity<ServiceArea[]>(serviceAreasQuery, []);
  return result.length ? result : fallbackAreas;
}

export async function getArea(slug: string) {
  const result = await fetchSanity<ServiceArea | null>(serviceAreaBySlugQuery, null, { slug });
  const fallback = fallbackAreas.find((area) => area.slug === slug);
  return result
    ? {
        ...result,
        region: result.region ?? fallback?.region ?? "Kenya",
        intro: result.intro ?? fallback?.intro ?? `Local energy and security installations in ${result.city}.`,
      }
    : fallback ?? null;
}

export async function getTestimonials() {
  const result = await fetchSanity<Testimonial[]>(testimonialsQuery, []);
  return result.length ? result : fallbackTestimonials;
}

export async function getSettings() {
  const result = await fetchSanity<SiteSettings | null>(siteSettingsQuery, null);
  return result
    ? {
        ...fallbackSettings,
        ...result,
        serviceRegions: result.serviceRegions?.length ? result.serviceRegions : fallbackSettings.serviceRegions,
        trustSignals: result.trustSignals?.length ? result.trustSignals : fallbackSettings.trustSignals,
      }
    : fallbackSettings;
}
