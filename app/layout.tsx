import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./styles/index.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { NavigationFeedback } from "@/components/navigation-feedback";
import { MotionProvider } from "@/components/motion-provider";
import { JsonLd } from "@/components/ui/json-ld";
import { businessFacts, directionsHref } from "@/lib/business-facts";
import { siteUrl } from "@/lib/site";

// Self-hosted Geist Latin variable font (OFL, see fonts/GEIST-LICENSE.txt).
const geist = localFont({ src: "./fonts/geist-latin-wght-normal.woff2", weight: "100 900", display: "swap", variable: "--font-geist" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0b0d0f" };

const title = "Asian Automobiles – Car Service in Anna Nagar West Extension, Chennai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: businessFacts.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description: businessFacts.description, url: "/", locale: "en_IN", siteName: businessFacts.name },
};

const { address } = businessFacts;
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": siteUrl + "/#business",
  name: businessFacts.name,
  url: siteUrl,
  description: businessFacts.description,
  telephone: businessFacts.phone.href,
  foundingDate: String(businessFacts.establishedYear),
  paymentAccepted: "Cash, UPI",
  hasMap: directionsHref,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${address.street}, ${address.landmark}, ${address.area}`,
    addressLocality: address.city,
    addressRegion: address.region,
    postalCode: address.postalCode,
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "21:00",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={geist.variable} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={businessSchema} />
        <a href="#main" className="skip-link">Skip to main content</a>
        <MotionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </MotionProvider>
        <NavigationFeedback />
      </body>
    </html>
  );
}
