"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { calculateEstimate, type QuoteEstimate, type QuotePropertyType, type QuoteService, type QuoteSystem } from "@/lib/estimate";

type ServiceChoice = QuoteService;
type PropertyType = QuotePropertyType;
type Estimate = QuoteEstimate;
type LeadPayload = {
  service: ServiceChoice;
  propertyType: PropertyType;
  system: QuoteSystem;
  estimate: Estimate;
  contact: { fullName: string; email: string; phone: string; location: string; message: string; consent: true };
};

const serviceOptions: { key: ServiceChoice; label: string; description: string; icon: string }[] = [
  { key: "solar", label: "Solar panels", description: "Generate your own electricity", icon: "☼" },
  { key: "battery", label: "Home battery", description: "Store energy for later", icon: "◈" },
  { key: "cctv", label: "CCTV security", description: "See more. Feel more secure.", icon: "◎" },
  { key: "ev-charger", label: "EV charger", description: "Charge smart at home", icon: "↯" },
  { key: "electrical-engineering", label: "Electrical engineering", description: "Plan an installation or upgrade", icon: "⌁" },
  { key: "electric-fence", label: "Electric fencing", description: "Plan a safer site perimeter", icon: "⌁" },
  { key: "electrical-wiring", label: "Electrical wiring", description: "Wiring and electrical upgrades", icon: "ϟ" },
  { key: "bundle", label: "A combination", description: "Solar, storage and more", icon: "✳" },
];

export function QuoteEstimator({ initialService }: { initialService?: string }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceChoice | "">(
    serviceOptions.find((option) => option.key === initialService)?.key ?? "",
  );
  const [propertyType, setPropertyType] = useState<PropertyType>("residential");
  const [solarSizeKwp, setSolarSizeKwp] = useState(4.5);
  const [batteryCapacityKwh, setBatteryCapacityKwh] = useState(8);
  const [cameraCount, setCameraCount] = useState(4);
  const [evChargerCount, setEvChargerCount] = useState(1);
  const [fenceLengthMetres, setFenceLengthMetres] = useState(80);
  const [wiringPoints, setWiringPoints] = useState(4);
  const [contact, setContact] = useState({ fullName: "", email: "", phone: "", location: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const estimate = calculateEstimate();

  const includesSolar = service === "solar" || service === "bundle";
  const includesBattery = service === "battery" || service === "bundle";
  const includesCctv = service === "cctv" || service === "bundle";
  const includesEvCharger = service === "ev-charger";
  const includesFence = service === "electric-fence";
  const includesWiring = service === "electrical-wiring";
  const next = () => setStep((current) => Math.min(current + 1, 4));
  const back = () => setStep((current) => Math.max(current - 1, 1));

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!service || !consent) return;
    setStatus("sending");
    setErrorMessage("");
    const payload: LeadPayload = {
      service,
      propertyType,
      system: {
        solarSizeKwp: includesSolar ? solarSizeKwp : 0,
        batteryCapacityKwh: includesBattery ? batteryCapacityKwh : 0,
        cameraCount: includesCctv ? cameraCount : 0,
        evChargerCount: includesEvCharger ? evChargerCount : 0,
        fenceLengthMetres: includesFence ? fenceLengthMetres : 0,
        wiringPoints: includesWiring ? wiringPoints : 0,
      },
      estimate,
      contact: { ...contact, consent: true },
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn't send your request. Please try again.");
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div className="quote-card">
      {status === "success" ? (
        <div className="quote-success" role="status">
          <span className="success-icon" aria-hidden="true">✓</span>
          <p className="eyebrow">MESSAGE RECEIVED</p>
          <h2>Thanks, {contact.fullName.split(" ")[0] || "we'll be in touch"}.</h2>
          <p>We&apos;ve received your project details and will be in touch to talk through the next steps.</p>
          <div className="success-summary"><span>Next step</span><b>Project-specific engineering review</b></div>
          <Link className="text-link" href="/">Back to the home page <span aria-hidden="true">→</span></Link>
        </div>
      ) : (
        <>
          <div className="quote-card-top">
            <div><p className="eyebrow">YOUR PROJECT BRIEF</p><span className="step-count">STEP {step} <span>OF 4</span></span></div>
            <div className="progress-dots" role="progressbar" aria-label="Quote steps" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step}>{[1, 2, 3, 4].map((number) => <span className={number <= step ? "active" : ""} key={number} />)}</div>
          </div>
          {step === 1 && <div className="quote-step">
            <h2>What are you<br />looking to do?</h2>
            <p className="step-description">Choose the service you&apos;re interested in. You can always talk through options later.</p>
            <div className="service-choice-grid">
              {serviceOptions.map((option) => <button type="button" className={`service-choice${service === option.key ? " selected" : ""}`} onClick={() => setService(option.key)} key={option.key} aria-pressed={service === option.key}>
                <span className="choice-icon" aria-hidden="true">{option.icon}</span><span><b>{option.label}</b><small>{option.description}</small></span><span className="choice-radio" aria-hidden="true" />
              </button>)}
            </div>
            <div className="quote-card-footer"><span>Choose an option to continue</span><button className="button button-dark" type="button" onClick={next} disabled={!service}>Continue <span aria-hidden="true">→</span></button></div>
          </div>}
          {step === 2 && <div className="quote-step">
            <h2>A little about<br />your property.</h2>
            <p className="step-description">These details help us understand the site and the scope you have in mind.</p>
            <fieldset className="property-switch"><legend>Site type</legend><div>{(["residential", "commercial", "industrial"] as const).map((type) => <button type="button" key={type} onClick={() => setPropertyType(type)} className={propertyType === type ? "selected" : ""} aria-pressed={propertyType === type}>{type === "residential" ? "Residential" : type === "commercial" ? "Commercial" : "Industrial"}</button>)}</div></fieldset>
            {includesSolar && <label className="range-field"><span><b>Solar system size</b><strong>{solarSizeKwp.toFixed(1)} kWp</strong></span><input type="range" min="2" max="15" step="0.5" value={solarSizeKwp} onChange={(event) => setSolarSizeKwp(Number(event.target.value))} /><small>Final capacity is confirmed after a site and load review.</small></label>}
            {includesBattery && <label className="range-field"><span><b>Battery capacity</b><strong>{batteryCapacityKwh} kWh</strong></span><input type="range" min="4" max="20" step="1" value={batteryCapacityKwh} onChange={(event) => setBatteryCapacityKwh(Number(event.target.value))} /><small>We&apos;ll check the right capacity against your usage.</small></label>}
            {includesCctv && <label className="range-field"><span><b>Number of cameras</b><strong>{cameraCount}</strong></span><input type="range" min="2" max="16" step="1" value={cameraCount} onChange={(event) => setCameraCount(Number(event.target.value))} /><small>Camera positions and coverage are confirmed at survey.</small></label>}
            {includesEvCharger && <label className="range-field"><span><b>Number of chargers</b><strong>{evChargerCount}</strong></span><input type="range" min="1" max="2" step="1" value={evChargerCount} onChange={(event) => setEvChargerCount(Number(event.target.value))} /><small>Electrical capacity is checked during the assessment.</small></label>}
            {includesFence && <label className="range-field"><span><b>Perimeter length</b><strong>{fenceLengthMetres} m</strong></span><input type="range" min="20" max="400" step="10" value={fenceLengthMetres} onChange={(event) => setFenceLengthMetres(Number(event.target.value))} /><small>Access, boundary conditions and safety requirements are assessed on site.</small></label>}
            {includesWiring && <label className="range-field"><span><b>Approximate wiring points</b><strong>{wiringPoints}</strong></span><input type="range" min="1" max="30" step="1" value={wiringPoints} onChange={(event) => setWiringPoints(Number(event.target.value))} /><small>Final scope depends on the existing installation and site survey.</small></label>}
            <div className="quote-card-footer"><button className="button button-back" type="button" onClick={back}>← Back</button><button className="button button-dark" type="button" onClick={next}>Review project scope <span aria-hidden="true">→</span></button></div>
          </div>}
          {step === 3 && <div className="quote-step estimate-step">
            <p className="eyebrow">YOUR PROJECT SCOPE</p><h2>A clear brief<br />to <em>get started.</em></h2>
            <p className="estimate-label">Pricing and energy performance are confirmed after a technical review of your site, equipment and requirements.</p>
            <div className="estimate-details">
              <div><span>Project type</span><b>{serviceOptions.find((option) => option.key === service)?.label}</b></div>
              <div><span>Property</span><b>{propertyType === "residential" ? "Residential" : propertyType === "commercial" ? "Commercial" : "Industrial"}</b></div>
              {includesSolar && <div><span>Solar</span><b>{solarSizeKwp.toFixed(1)} kWp</b></div>}
              {includesBattery && <div><span>Battery</span><b>{batteryCapacityKwh} kWh</b></div>}
              {includesCctv && <div><span>Cameras</span><b>{cameraCount}</b></div>}
              {includesEvCharger && <div><span>EV chargers</span><b>{evChargerCount}</b></div>}
              {includesFence && <div><span>Perimeter length</span><b>{fenceLengthMetres} m (approx.)</b></div>}
              {includesWiring && <div><span>Wiring points</span><b>{wiringPoints} (approx.)</b></div>}
            </div>
            <p className="estimate-disclaimer">This is a scope summary, not a price or energy-savings promise. A project-specific proposal follows review of the property, existing supply, usage and installation requirements.</p>
            <div className="quote-card-footer"><button className="button button-back" type="button" onClick={back}>← Adjust details</button><button className="button button-dark" type="button" onClick={next}>Continue to contact details <span aria-hidden="true">→</span></button></div>
          </div>}
          {step === 4 && <form className="quote-step contact-step" onSubmit={submitLead}>
            <h2>Where can we<br />send your <em>next step?</em></h2>
            <p className="step-description">We&apos;ll use these details to follow up about your project enquiry. No marketing emails.</p>
            <div className="contact-fields">
              <label>Your name<input autoComplete="name" name="name" required minLength={2} maxLength={100} value={contact.fullName} onChange={(event) => setContact({ ...contact, fullName: event.target.value })} placeholder="e.g. Alex Taylor" /></label>
              <label>Email address<input autoComplete="email" name="email" type="email" required value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} placeholder="you@example.com" /></label>
              <label>Phone number<input autoComplete="tel" name="phone" type="tel" required minLength={8} maxLength={30} value={contact.phone} onChange={(event) => setContact({ ...contact, phone: event.target.value })} placeholder="e.g. +254 7XX XXX XXX" /></label>
              <label>Town / county<input autoComplete="address-level2" name="location" required minLength={2} maxLength={100} value={contact.location} onChange={(event) => setContact({ ...contact, location: event.target.value })} placeholder="e.g. Nakuru, Nakuru County" /></label>
              <label className="message-field">Anything else we should know? <span>(optional)</span><textarea name="message" rows={3} maxLength={1000} value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} placeholder="Your project, timing, questions..." /></label>
            </div>
            <div className="consent-row">
              <label className="consent-check"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required /><span>I agree to be contacted about this project enquiry. My details will be shared with the business&apos;s CRM provider to handle this enquiry.</span></label>
              <p className="consent-privacy">Read our <Link href="/privacy">privacy notice</Link>.</p>
            </div>
            {status === "error" && <p className="form-error" role="alert">{errorMessage}</p>}
            <div className="quote-card-footer"><button className="button button-back" type="button" onClick={back} disabled={status === "sending"}>← Back</button><button className="button button-dark" type="submit" disabled={!consent || status === "sending"}>{status === "sending" ? "Sending..." : "Send my details"} <span aria-hidden="true">↗</span></button></div>
            <p className="secure-note"><span aria-hidden="true">▣</span> Your details are sent securely to our team.</p>
          </form>}
        </>
      )}
    </div>
  );
}
