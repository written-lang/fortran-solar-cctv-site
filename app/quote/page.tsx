import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { QuoteEstimator } from "@/components/quote-estimator";
import { getSettings } from "@/lib/content";
import { getPhoneHref } from "@/lib/phone";

export const metadata: Metadata = {
  title: "Request an Electrical Engineering or Solar Assessment",
  description: "Tell Fortran about your electrical engineering, solar, battery, EV charging, electric fencing, electrical wiring or CCTV project in Kenya.",
};

type Props = { searchParams: Promise<{ service?: string }> };

export default function QuotePage({ searchParams }: Props) {
  return (
    <Suspense fallback={<section className="quote-page"><div className="site-container quote-container"><p>Preparing your project form...</p></div></section>}>
      <QuoteContent searchParams={searchParams} />
    </Suspense>
  );
}

async function QuoteContent({ searchParams }: Props) {
  const { service } = await searchParams;
  const settings = await getSettings();
  const phoneHref = getPhoneHref(settings.phone);
  const allowedServices = ["solar", "battery", "cctv", "ev-charger", "electric-fence", "electrical-wiring", "electrical-engineering", "bundle"];
  const initialService = allowedServices.includes(service || "") ? service : undefined;
  return (
    <section className="quote-page">
      <div className="site-container quote-container">
        <div className="quote-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> A FEW DETAILS. A CLEARER SCOPE.</p>
          <h1>Tell us about<br /><em>your project.</em></h1>
          <p>Share the site, service and outcome you have in mind. Our team can review the scope and follow up about the right next step.</p>
          <div className="quote-promise"><span aria-hidden="true">✳</span><span><b>Designed around your site</b><small>Equipment, pricing and performance are confirmed after technical review—not guessed from a generic calculator.</small></span></div>
          <div className="quote-side-links"><span>Want to see what we do?</span>{phoneHref ? <a href={phoneHref}>Talk to our team <span aria-hidden="true">↗</span></a> : <Link href="/services">Explore our services <span aria-hidden="true">↗</span></Link>}</div>
        </div>
        <QuoteEstimator initialService={initialService} />
      </div>
    </section>
  );
}
