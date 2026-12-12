import type { Metadata } from "next";
import { CookieConsent } from "@/components/cookie-consent";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getSettings } from "@/lib/content";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fortran.example";
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const description = settings.defaultSeo?.description ||
    `Electrical engineering, solar, battery storage, EV charging, electric fencing, wiring and CCTV services across ${settings.serviceRegions.join(", ")}.`;
  const title = settings.defaultSeo?.title || `${settings.businessName} | Electrical Engineering, Solar & Security`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${settings.businessName}` },
    description,
    applicationName: settings.businessName,
    openGraph: {
      type: "website",
      siteName: settings.businessName,
      locale: "en_KE",
      title,
      description,
    },
    robots: { index: allowIndexing, follow: allowIndexing },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
