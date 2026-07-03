import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Modern Mint Dental Care | Gentle Care, Confident Smiles",
  description:
    "Modern Mint Dental Care offers premium dental services including teeth whitening, root canal, braces, implants, and pediatric dentistry. Book your appointment today.",
  keywords:
    "dentist, dental clinic, teeth whitening, root canal, braces, dental implants, pediatric dentistry, Lahore dentist",
  openGraph: {
    title: "Modern Mint Dental Care | Gentle Care, Confident Smiles",
    description:
      "Premium dental care with gentle touch. Trusted by 1,200+ happy patients.",
    type: "website",
    locale: "en_PK",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Modern Mint Dental Care",
  description:
    "Premium dental care clinic offering gentle and comprehensive dental services.",
  telephone: "+92-300-123-4567",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Main Street, Gulberg III",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "17:00",
    },
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
