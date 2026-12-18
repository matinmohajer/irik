import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { AFTER_SALES_PILLARS } from "@/lib/b2b-data";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export function AfterSalesSection({
  mode = "compact",
}: {
  mode?: "compact" | "full";
}) {
  return (
    <section className="stone-band" aria-labelledby="after-sales-heading">
      <div className="container sla-layout">
        <div className="sla-aside">
          <span className="kicker">خدمات پس از فروش و تعهدات فنی</span>
          <h2 id="after-sales-heading" className="sla-title">
            خدمات پس از فروش و پشتیبانی فنی
          </h2>
          <p className="sla-intro">
            سلامت دستگاه‌ها پیش از تحویل بررسی می‌شود، در صورت نیاز ارتقای رم و SSD انجام می‌گیرد و اگر پس از خرید مشکلی پیش بیاید، پیگیری
            گارانتی و خدمات فنی از طریق آیریک انجام می‌شود.
          </p>

          <div className="sla-contact-box">
            <span className="sla-contact-label">تماس مستقیم واحد پشتیبانی و فروش سازمانی</span>
            <a href={siteConfig.phoneHref} dir="ltr" className="sla-phone">
              {siteConfig.phoneDisplay}
            </a>
            <span className="sla-hours">{siteConfig.hours}</span>
          </div>

          <div className="sla-aside-actions">
            {mode === "compact" ? (
              <Link href="/after-sales" className="btn btn-dark">
                جزئیات کامل خدمات پس از فروش
              </Link>
            ) : (
              <a
                href={whatsappHref("سلام، از صفحه خدمات پس از فروش پیام می‌دهم و نیاز به پشتیبانی دارم.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <Icon name="whatsapp" className="icon" />
                ثبت درخواست پشتیبانی در واتس‌اپ
              </a>
            )}
          </div>
        </div>

        <div className="sla-ledger">
          {AFTER_SALES_PILLARS.map((pillar) => (
            <article key={pillar.id} className="sla-row">
              <div className="sla-row-num" aria-hidden="true">
                {pillar.code}
              </div>
              <div className="sla-row-body">
                <div className="sla-row-head">
                  <h3>{pillar.title}</h3>
                  <span className="sla-row-tag">{pillar.badge}</span>
                </div>
                <p>{pillar.summary}</p>
                {mode === "full" && (
                  <ul className="sla-details">
                    {pillar.details.map((item) => (
                      <li key={item}>
                        <Icon name="check" className="icon icon-sm" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
