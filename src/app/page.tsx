import { HomeAfterSales } from "@/components/home/HomeAfterSales";
import { HomeCatalog } from "@/components/home/HomeCatalog";
import { HomeCorporate } from "@/components/home/HomeCorporate";
import { HomeHero } from "@/components/home/HomeHero";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: siteConfig.tagline,
  description: siteConfig.description,
  path: "/",
  image: "/images/ipn-share.jpg",
});

export default function HomePage() {
  return (
    <main className="home container">
      <HomeHero />
      <HomeCatalog />
      <HomeCorporate />
      <HomeAfterSales />
    </main>
  );
}
