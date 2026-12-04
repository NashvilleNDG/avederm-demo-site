import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SITE, CHANNELS, FAQ } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const title = "Avenue Dermatology | Direct-Pay Dermatologist in Nashville, TN";
const description =
  "Physician-led, direct-pay dermatology in Midtown Nashville. Skin exams, skin cancer prevention, acne, hair loss, procedures and cosmetic care, with every price listed. Book online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: "/" },
  applicationName: SITE.name,
  keywords: [
    "dermatologist Nashville",
    "Nashville dermatology",
    "direct-pay dermatologist",
    "skin cancer screening Nashville",
    "total body skin exam Nashville",
    "acne dermatologist Nashville",
    "hair loss dermatologist Nashville",
    "Midtown Nashville dermatologist",
    "West End dermatology",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F3",
  colorScheme: "light",
};

const priced = CHANNELS.flatMap((c) =>
  c.services.map((s) => ({
    "@type": "Offer",
    name: s.note ? `${s.name} (${s.note})` : s.name,
    category: c.name,
    ...(s.price !== null
      ? {
          priceSpecification: {
            "@type": "PriceSpecification",
            price: s.price,
            priceCurrency: "USD",
            ...(s.label.startsWith("from") ? { minPrice: s.price } : {}),
          },
        }
      : {}),
    itemOffered: { "@type": "MedicalProcedure", name: s.name },
  })),
);

const address = {
  "@type": "PostalAddress",
  streetAddress: SITE.street,
  addressLocality: SITE.city,
  addressRegion: SITE.region,
  postalCode: SITE.zip,
  addressCountry: "US",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalClinic", "Dermatology"],
      "@id": `${SITE.url}/#clinic`,
      name: SITE.name,
      alternateName: SITE.short,
      url: SITE.url,
      email: SITE.email,
      slogan: "Thoughtful skin health, practiced with precision.",
      description,
      medicalSpecialty: "Dermatology",
      address,
      geo: { "@type": "GeoCoordinates", latitude: SITE.lat, longitude: SITE.lng },
      areaServed: [{ "@type": "City", name: "Nashville" }, "Midtown", "West End", "The Gulch"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "16:00",
        },
      ],
      currenciesAccepted: "USD",
      priceRange: "$75–$250",
      sameAs: [SITE.instagram],
      potentialAction: {
        "@type": "ReserveAction",
        target: { "@type": "EntryPoint", urlTemplate: SITE.booking },
        name: "Book an appointment",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services and transparent pricing",
        itemListElement: priced,
      },
      founder: { "@id": `${SITE.url}/#neelam-patel` },
      employee: [{ "@id": `${SITE.url}/#neelam-patel` }, { "@id": `${SITE.url}/#haylie-hendrickson` }],
    },
    {
      "@type": "Physician",
      "@id": `${SITE.url}/#neelam-patel`,
      name: "Neelam Patel, MD",
      description:
        "Board-certified dermatologist and founder of Avenue Dermatology. Trained at Vanderbilt University and the University of Mississippi. Clinical interests include sun protection, skin cancer prevention and long-term skin health.",
      medicalSpecialty: "Dermatology",
      url: `${SITE.url}/#team`,
      image: `${SITE.url}/images/team-neelam-patel.jpg`,
      address,
      parentOrganization: { "@id": `${SITE.url}/#clinic` },
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#haylie-hendrickson`,
      name: "Haylie Hendrickson, PA-C",
      jobTitle: "Board-certified Physician Assistant",
      image: `${SITE.url}/images/team-haylie-hendrickson.jpg`,
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of Arizona" },
        { "@type": "CollegeOrUniversity", name: "University of Evansville" },
      ],
      worksFor: { "@id": `${SITE.url}/#clinic` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#clinic` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* hide scroll-reveal elements before first paint only when motion is allowed (GSAP reveals them) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('m');setTimeout(function(){document.documentElement.classList.add('m-fallback')},4000)}",
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
