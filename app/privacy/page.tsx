import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Fortran handles information submitted through the website quote form.",
};

export default async function PrivacyPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero eyebrow="Your information" title="Privacy notice" description="A clear explanation of how enquiries submitted on this website are handled." />
      <section className="section inner-section">
        <article className="site-container privacy-content">
          <p className="privacy-template-note"><b>Setup note:</b> This is a starter notice. Confirm the legal business identity, lawful basis, retention period and contact details, and have it reviewed against Kenya&apos;s Data Protection Act, 2019 before publishing.</p>
          <p className="eyebrow">LAST UPDATED: 12 DECEMBER 2026</p>
          <h2>Who is responsible for your information?</h2>
          <p>{settings.businessName} is responsible for information you submit through this website. To ask a question or make a privacy request, {settings.email ? <>email <a href={`mailto:${settings.email}`}>{settings.email}</a></> : <>use the <Link href="/contact">contact page</Link></>}.</p>
          <h2>What information does the quote form collect?</h2>
          <p>The form asks for your name, email address, phone number, town or county, project type, property type and system sizing preferences. You can also choose to include a message. The form provides a project-scope summary, not a price or energy-savings estimate; those details are confirmed after technical review.</p>
          <h2>How is it used?</h2>
          <p>We use the details you provide to respond to your quote request, discuss the project and prepare any follow-up estimate. The form requires your consent to be contacted about that enquiry. It does not subscribe you to unrelated marketing.</p>
          <h2>Who receives the enquiry?</h2>
          <p>Enquiries are forwarded to the business&apos;s GoHighLevel CRM workflow so the team can receive and follow up on your request. The workflow endpoint is configured on the server and is not exposed to your browser.</p>
          <h2>Cookies and browser storage</h2>
          <p>This preview uses essential browser storage only. Optional analytics and marketing cookies are not active. You can reopen the cookie notice from the footer.</p>
          <h2>How long is information kept?</h2>
          <p>Set and publish the business&apos;s retention period here before launch. Enquiry information should only be retained for as long as needed for the stated purpose and any applicable record-keeping requirements.</p>
          <h2>Your choices and rights</h2>
          <p>You can ask about the personal information held about you, request a correction or deletion where applicable, or withdraw consent for future contact. {settings.email ? <>Email <a href={`mailto:${settings.email}`}>{settings.email}</a> to make a request.</> : <>Use the <Link href="/contact">contact page</Link> to make a request.</>}</p>
        </article>
      </section>
    </>
  );
}
