import type { Metadata } from "next";
import { IconSprite } from "@/components/icons/IconSprite";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { vazirmatn } from "@/fonts";
import { getCategoryTree } from "@/lib/data";
import { organizationJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: `${siteConfig.name} | ${siteConfig.legalName}`,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categoryTree = await getCategoryTree();

  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <IconSprite />
        <SiteHeader categoryTree={categoryTree} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
