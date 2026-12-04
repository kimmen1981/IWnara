import type { Facility } from "./site-config";
import { siteConfig } from "./site-config";
import type { Metadata } from "next";

// Preview and local environments should not be indexed. Vercel sets this itself.
export const publicIndexing = process.env.VERCEL_ENV === "production";
export const pageUrl = (path: string) => new URL(path, siteConfig.url).toString();

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: pageUrl("/brand/logo-relief.jpeg"), width: 1881, height: 836, alt: "IW Nära – ditt lokala gym i Timrå och Sundsvall" }];
  return {
    title, description, alternates: { canonical: pageUrl(path) },
    openGraph: { title, description, url: pageUrl(path), locale: "sv_SE", type: "website", siteName: siteConfig.name, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function facilityStructuredData(facility: Facility) {
  return {
    "@context": "https://schema.org", "@type": "ExerciseGym",
    "@id": `${pageUrl(`/${facility.slug}`)}#gym`,
    name: `IW nära ${facility.name}`, url: pageUrl(`/${facility.slug}`),
    description: facility.description,
    sameAs: siteConfig.socials.map(social => social.href),
    image: facility.photos.map(photo => pageUrl(photo.src)),
    address: {
      "@type": "PostalAddress", streetAddress: facility.street,
      addressLocality: facility.area, addressCountry: "SE",
      ...(facility.postalCode ? { postalCode: facility.postalCode } : {}),
    },
    ...(facility.email ? { email: facility.email } : {}),
    telephone: facility.phones[0],
    contactPoint: facility.phones.map(phone => ({ "@type": "ContactPoint", telephone: phone, contactType: "customer service", availableLanguage: "Swedish" })),
    ...(!facility.openingNotice ? { openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: facility.opens, closes: facility.closes,
    }] } : {}),
  };
}
