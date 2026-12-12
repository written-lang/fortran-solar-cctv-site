import { z } from "zod";
import { calculateEstimate } from "@/lib/estimate";

const leadSchema = z.object({
  service: z.enum(["solar", "battery", "cctv", "ev-charger", "electric-fence", "electrical-wiring", "electrical-engineering", "bundle"]),
  propertyType: z.enum(["residential", "commercial", "industrial"]),
  system: z.object({
    solarSizeKwp: z.number().min(0).max(15),
    batteryCapacityKwh: z.number().min(0).max(20),
    cameraCount: z.number().int().min(0).max(16),
    evChargerCount: z.number().int().min(0).max(2),
    fenceLengthMetres: z.number().int().min(0).max(400),
    wiringPoints: z.number().int().min(0).max(30),
  }).strict(),
  estimate: z.object({ pricingStatus: z.literal("assessment-required") }).strict(),
  contact: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().min(8).max(30),
    location: z.string().trim().min(2).max(100),
    message: z.string().trim().max(1000),
    consent: z.literal(true),
  }).strict(),
}).strict().superRefine(({ service, system }, context) => {
  const requiredSystems = {
    solarSizeKwp: service === "solar" || service === "bundle",
    batteryCapacityKwh: service === "battery" || service === "bundle",
    cameraCount: service === "cctv" || service === "bundle",
    evChargerCount: service === "ev-charger",
    fenceLengthMetres: service === "electric-fence",
    wiringPoints: service === "electrical-wiring",
  };
  for (const field of Object.keys(requiredSystems) as (keyof typeof system)[]) {
    const required = requiredSystems[field];
    const value = system[field];
    if (required ? value <= 0 : value !== 0) {
      context.addIssue({
        code: "custom",
        path: ["system", field],
        message: required ? "Choose a non-zero system size." : "This system size does not match the selected service.",
      });
    }
  }
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please submit a valid form response." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Please check your details and try again.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const expectedEstimate = calculateEstimate();
  if (parsed.data.estimate.pricingStatus !== expectedEstimate.pricingStatus) {
    return Response.json({ error: "Please refresh and submit the project enquiry again." }, { status: 422 });
  }

  const webhookUrl = process.env.GOHIGHLEVEL_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("Lead submission is unavailable: GOHIGHLEVEL_WEBHOOK_URL is not configured.");
    return Response.json({ error: "Our enquiry form is temporarily unavailable. Please contact our team directly." }, { status: 503 });
  }

  let url: URL;
  try {
    url = new URL(webhookUrl);
  } catch {
    console.error("Lead submission is unavailable: GOHIGHLEVEL_WEBHOOK_URL is not a valid URL.");
    return Response.json({ error: "Our enquiry form is temporarily unavailable. Please contact our team directly." }, { status: 503 });
  }
  const allowedWebhookDomains = ["leadconnectorhq.com", "msgsndr.com", "gohighlevel.com"];
  const hasAllowedHost = allowedWebhookDomains.some((domain) =>
    url.hostname === domain || url.hostname.endsWith(`.${domain}`),
  );
  if (url.protocol !== "https:" || url.username || url.password || !hasAllowedHost) {
    console.error("Lead submission is unavailable: GOHIGHLEVEL_WEBHOOK_URL must be an HTTPS GoHighLevel URL without embedded credentials.");
    return Response.json({ error: "Our enquiry form is temporarily unavailable. Please contact our team directly." }, { status: 503 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...parsed.data,
        estimate: expectedEstimate,
        source: "Fortran website project enquiry",
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) {
      console.error(`GoHighLevel webhook returned HTTP ${response.status}.`);
      return Response.json({ error: "We couldn't send your request just now. Please try again shortly." }, { status: 502 });
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error("Unable to deliver lead to GoHighLevel.", error);
    return Response.json({ error: "We couldn't send your request just now. Please try again shortly." }, { status: 502 });
  }
}
