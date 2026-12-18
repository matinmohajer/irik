import Link from "next/link";
import { Icon } from "@/components/icons/Icon";

export function HomeAfterSales() {
  return (
    <section className="home-service home-support" aria-labelledby="support-title">
      <Icon name="shield" />
      <div>
        <h2 id="support-title">خدمات پس از فروش و گارانتی</h2>
        <p>پیگیری گارانتی، ارتقای سخت‌افزار و خدمات فنی در محل برای شرکت‌های اصفهان</p>
      </div>
      <Link className="home-link" href="/after-sales">
        مشاهده خدمات و شرایط
        <Icon name="arrow-left" />
      </Link>
    </section>
  );
}
