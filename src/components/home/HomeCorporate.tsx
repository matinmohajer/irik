import Link from "next/link";
import { ClientLogosSection } from "@/components/b2b/ClientLogosSection";
import { Icon } from "@/components/icons/Icon";

export function HomeCorporate() {
  return (
    <section className="home-corporate" aria-labelledby="corporate-title">
      <div className="home-service">
        <Icon name="building" />
        <div>
          <h2 id="corporate-title">فروش سازمانی</h2>
          <p>تأمین تجهیزات شرکت‌ها و سازمان‌ها با امکان صدور فاکتور رسمی</p>
        </div>
        <div className="home-actions">
          <Link className="btn btn-primary" href="/corporate#proforma">
            درخواست پیش‌فاکتور
          </Link>
          <Link className="home-link" href="/corporate">
            شرایط فروش سازمانی
            <Icon name="chev-start" className="icon icon-sm" />
          </Link>
        </div>
      </div>
      <ClientLogosSection />
    </section>
  );
}
