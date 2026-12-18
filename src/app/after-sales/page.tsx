import Link from "next/link";
import { AfterSalesSection } from "@/components/b2b/AfterSalesSection";
import { Icon } from "@/components/icons/Icon";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { AFTER_SALES_FAQS, AFTER_SALES_WORKFLOW } from "@/lib/b2b-data";
import { buildPageMetadata, faqJsonLd } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "خدمات پس از فروش، گارانتی و پشتیبانی فنی",
  description:
    "خدمات پس از فروش آیریک: پیگیری مستقیم گارانتی، تست و ارتقای RAM/SSD پیش از تحویل، ۷ روز مهلت تست، و سرویس و پشتیبانی فنی در محل برای شرکت‌ها در اصفهان و سراسر ایران.",
  path: "/after-sales",
});

export default function AfterSalesPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(AFTER_SALES_FAQS)} />
      <Breadcrumb items={[{ label: "آیریک", href: "/" }, { label: "خدمات پس از فروش" }]} />

      <section className="container corp-banner-wrap">
        <div className="corp-page-banner corp-page-banner-sky">
          <div className="corp-page-banner-copy">
            <span className="corp-slide-tag">پشتیبانی و گارانتی آیریک</span>
            <h1>خدمات پس از فروش و پشتیبانی فنی</h1>
            <p>
              سلامت دستگاه‌ها پیش از تحویل بررسی می‌شود، در صورت درخواست ارتقای RAM و SSD انجام می‌گیرد و پس از خرید، پیگیری گارانتی و
              سرویس در محل (اصفهان) از طریق آیریک انجام می‌شود.
            </p>
            <div className="corp-slide-actions">
              <a
                href={whatsappHref("سلام، از صفحه خدمات پس از فروش پیام می‌دهم و نیاز به پشتیبانی / پیگیری گارانتی دارم.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn corp-btn-accent"
              >
                <Icon name="whatsapp" className="icon" />
                ثبت درخواست در واتس‌اپ
              </a>
              <a href={siteConfig.phoneHref} className="btn corp-btn-outline">
                <Icon name="phone" className="icon icon-sm" />
                تماس مستقیم: <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="corp-banner-sheet">
            <h3>خلاصه خدمات پس از فروش</h3>
            <dl>
              <div>
                <dt>اصالت کالا</dt>
                <dd>شماره سریال قابل استعلام</dd>
              </div>
              <div>
                <dt>مهلت تست فنی</dt>
                <dd>۷ روز تست و تعویض</dd>
              </div>
              <div>
                <dt>پیگیری گارانتی</dt>
                <dd>مستقیم از طریق آیریک</dd>
              </div>
              <div>
                <dt>ارتقای سخت‌افزار</dt>
                <dd>RAM و SSD پیش از تحویل</dd>
              </div>
              <div>
                <dt>سرویس در محل</dt>
                <dd>شرکت‌ها و دفاتر شهر اصفهان</dd>
              </div>
              <div>
                <dt>ساعات پاسخ‌گویی</dt>
                <dd>{siteConfig.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <AfterSalesSection mode="full" />

      <section className="container corp-section" aria-labelledby="support-workflow-heading">
        <div className="corp-heading-row">
          <span className="corp-heading-line" aria-hidden="true" />
          <h2 id="support-workflow-heading">مراحل پیگیری پشتیبانی و گارانتی</h2>
          <span className="corp-heading-line" aria-hidden="true" />
        </div>

        <div className="ruled-steps">
          {AFTER_SALES_WORKFLOW.map((item) => (
            <div key={item.step} className="ruled-step">
              <span className="ruled-step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="corp-section-more">
          <Link href="/corporate" className="corp-pill-outline">
            مشاهده شرایط فروش سازمانی
          </Link>
        </div>
      </section>

      <FaqAccordion title="سؤالات متداول گارانتی و خدمات پس از فروش" items={AFTER_SALES_FAQS} />
    </>
  );
}
