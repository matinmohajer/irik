import type { Metadata } from "next";
import type { FaqItem } from "@/lib/b2b-data";
import { siteConfig } from "@/lib/site-config";
import type { Post, Product } from "@/lib/types";

export function absoluteUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = image ? (image.startsWith("http") ? image : absoluteUrl(image)) : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: "fa_IR",
      siteName: `${siteConfig.name} | ${siteConfig.legalName}`,
      title,
      description,
      url: canonical,
      ...(ogImage ? { images: [{ url: ogImage, alt: title }] } : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

/**
 * Organization + ComputerStore (LocalBusiness) structured data rendered in RootLayout.
 * Tells Google both the corporate B2B identity and the physical Isfahan store location
 * plus nationwide Iran service coverage.
 */
export function organizationJsonLd() {
  const url = absoluteUrl("/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: siteConfig.name,
        alternateName: [siteConfig.legalName, "Irick Pardazesh Novin", "IPN"],
        url,
        email: siteConfig.email,
        telephone: siteConfig.phoneE164,
        description: siteConfig.description,
        areaServed: {
          "@type": "Country",
          name: "Iran",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phoneE164,
            contactType: "sales",
            areaServed: "IR",
            availableLanguage: ["fa", "en"],
          },
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phoneE164,
            contactType: "customer support",
            areaServed: "IR",
            availableLanguage: ["fa"],
          },
        ],
      },
      {
        "@type": "ComputerStore",
        "@id": `${url}/#store`,
        name: `${siteConfig.name} — ${siteConfig.legalName}`,
        url,
        telephone: siteConfig.phoneE164,
        email: siteConfig.email,
        priceRange: "$$-$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address,
          addressLocality: siteConfig.city,
          addressRegion: "اصفهان",
          addressCountry: siteConfig.country,
        },
        areaServed: [
          { "@type": "City", name: "اصفهان" },
          { "@type": "Country", name: "ایران" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "09:00",
            closes: "20:00",
          },
        ],
        parentOrganization: {
          "@id": `${url}/#organization`,
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export function productJsonLd(product: Product, categoryName?: string) {
  const productUrl = absoluteUrl(`/product/${product.slug}`);
  const images = product.images.map((img) => (img.startsWith("http") ? img : absoluteUrl(img)));

  // Schema.org expects ISO 4217 currency; Toman * 10 = IRR (Iranian Rial).
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: productUrl,
    availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@id": `${absoluteUrl("/")}/#organization`,
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  if (product.price > 0) {
    offer.priceCurrency = "IRR";
    offer.price = Math.round(product.price * 10);
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    url: productUrl,
    ...(images.length > 0 ? { image: images } : {}),
    ...(product.shortDescription ? { description: product.shortDescription } : {}),
    ...(product.sku ? { sku: product.sku } : {}),
    ...(categoryName ? { category: categoryName } : {}),
    ...(product.brand
      ? {
          brand: {
            "@type": "Brand",
            name: product.brand,
          },
        }
      : {}),
    offers: offer,
    ...(product.rating !== undefined && product.reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
  };
}

export function articleJsonLd(post: Post) {
  const url = absoluteUrl(`/magazine/${post.slug}`);
  const image = post.image ? (post.image.startsWith("http") ? post.image : absoluteUrl(post.image)) : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.dateIso,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    inLanguage: "fa-IR",
    articleSection: post.categoryLabel,
    ...(image ? { image: [image] } : {}),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@id": `${absoluteUrl("/")}/#organization`,
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
