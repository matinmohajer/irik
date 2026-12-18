import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { siteConfig } from "@/lib/site-config";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="home-name">{siteConfig.legalName}</p>
        <h1 id="home-title">فروش و تأمین تجهیزات کامپیوتری</h1>
        <p>لپ‌تاپ، مانیتور و قطعات کامپیوتر در بازار بزرگ کامپیوتر اصفهان</p>
        <a className="btn btn-primary" href="#catalog">
          مشاهده محصولات
          <Icon name="arrow-left" />
        </a>
      </div>
      <Image
        className="home-equipment"
        src="/images/equipment.webp"
        width={1200}
        height={800}
        alt=""
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 700px) 82vw, (max-width: 1200px) 42vw, 500px"
      />
    </section>
  );
}
