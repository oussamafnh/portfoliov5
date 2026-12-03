import { Metadata } from "next";
import LinktreeClient from "./LinktreeClient";

export const metadata: Metadata = {
  title: "Links",
  description: "Find Oussama Fannah on GitHub, LinkedIn, Twitter/X, and more.",
  alternates: {
    canonical: "https://oussamafannah.com/linktree",
  },
  openGraph: {
    title: "Links | Oussama Fannah",
    description: "Find Oussama Fannah on GitHub, LinkedIn, Twitter/X, and more.",
    url: "https://oussamafannah.com/linktree",
    siteName: "Oussama Fannah",
    type: "profile",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Oussama Fannah | Links" }],
  },
  twitter: {
    card: "summary",
    title: "Links | Oussama Fannah",
    description: "Find Oussama Fannah on GitHub, LinkedIn, Twitter/X, and more.",
    creator: "@OTFnnh",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Oussama Fannah",
  url: "https://oussamafannah.com",
  sameAs: [
    "https://github.com/oussamafnh",
    "https://www.linkedin.com/in/oussama-fannah/",
    "https://x.com/OTFnnh",
  ],
  email: "fannahoussama4@gmail.com",
  jobTitle: "Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salé",
    addressCountry: "MA",
  },
};

export default function LinktreePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* <LinktreeClient /> */}
    </>
  );
}