import Link from "next/link";
import { AfterSalesSection } from "@/components/b2b/AfterSalesSection";
import { ClientCarousel } from "@/components/b2b/ClientCarousel";
import { ProformaForm } from "@/components/b2b/ProformaForm";
import { Icon } from "@/components/icons/Icon";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CORPORATE_FAQS, PROCUREMENT_STEPS, TEAM_SOLUTIONS } from "@/lib/b2b-data";
import { buildPageMetadata, faqJsonLd } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "فروش سازمانی و تأمین تجهیزات کامپیوتری شرکت‌ها",
  description:
    "تأمین لپ‌تاپ، کامپیوتر، مانیتور و تجهیزات شبکه برای شرکت‌ها و سازمان‌ها با صدور فاکتور رسمی، شرایط تسویه شرکتی، ارتقای RAM/SSD پیش از تحویل و سرویس در محل اصفهان — ارسال به سراسر ایران.",
  path: "/corporate",
});

export default function CorporatePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(CORPORATE_FAQS)} />
      <Breadcrumb items={[{ label: "آیریک", href: "/" }, { label: "فروش سازمانی" }]} />

      <section className="container corp-banner-wrap">
        <div className="corp-page-banner">
          <div className="corp-page-banner-copy">
            <span className="corp-slide-tag">فروش سازمانی آیریک</span>
            <h1>تأمین تجهیزات کامپیوتری شرکت‌ها و سازمان‌ها</h1>
            <p>
              تأمین لپ‌تاپ، سیستم اداری و مهندسی، مانیتور و تجهیزات شبکه با صدور پیش‌فاکتور و فاکتور رسمی ارزش افزوده، امکان تسویه چکی
              برای شرکت‌های طرف قرارداد، ارتقای سخت‌افزار پیش از تحویل و سرویس در محل اصفهان.
            </p>
            <div className="corp-slide-actions">
              <a href="#proforma" className="btn corp-btn-accent">
                <Icon name="file-text" className="icon icon-sm" />
                درخواست پیش‌فاکتور
              </a>
              <a
                href={whatsappHref("سلام، از صفحه فروش سازمانی پیام می‌دهم و درباره تأمین تجهیزات شرکت سؤال دارم.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn corp-btn-outline"
              >
                <Icon name="whatsapp" className="icon" />
                گفتگو در واتس‌اپ
              </a>
            </div>
          </div>

          <div className="corp-banner-sheet">
            <h3>شرایط فروش سازمانی</h3>
            <dl>
              <div>
                <dt>پیش‌فاکتور</dt>
                <dd>بر اساس موجودی و قیمت روز</dd>
              </div>
              <div>
                <dt>فاکتور رسمی</dt>
                <dd>ارزش افزوده برای اشخاص حقوقی</dd>
              </div>
              <div>
                <dt>شرایط تسویه</dt>
                <dd>نقدی یا چکی (طرف قرارداد)</dd>
              </div>
              <div>
                <dt>آماده‌سازی فنی</dt>
                <dd>تست و ارتقای RAM/SSD پیش از تحویل</dd>
              </div>
              <div>
                <dt>پشتیبانی و ارسال</dt>
                <dd>سرویس در محل اصفهان · ارسال سراسری</dd>
              </div>
              <div>
                <dt>تماس مستقیم</dt>
                <dd>
                  <a href={siteConfig.phoneHref} dir="ltr">
                    {siteConfig.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="proforma" className="container corp-section">
        <ProformaForm />
      </section>

      <section className="container corp-section" aria-labelledby="workflow-heading">
        <div className="corp-heading-row">
          <span className="corp-heading-line" aria-hidden="true" />
          <h2 id="workflow-heading">روند تأمین سازمانی</h2>
          <span className="corp-heading-line" aria-hidden="true" />
        </div>

        <div className="ruled-steps">
          {PROCUREMENT_STEPS.map((item) => (
            <div key={item.step} className="ruled-step">
              <span className="ruled-step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <ClientCarousel />

      <section className="container corp-section" aria-labelledby="solutions-heading">
        <div className="corp-heading-row">
          <span className="corp-heading-line" aria-hidden="true" />
          <h2 id="solutions-heading">تجهیزات متناسب با هر واحد</h2>
          <span className="corp-heading-line" aria-hidden="true" />
        </div>

        <div className="directory-grid">
          {TEAM_SOLUTIONS.map((sol) => (
            <article key={sol.id} className="directory-cell">
              <div className="directory-top">
                <span className="directory-team">
                  <Icon name={sol.icon} className="icon icon-sm" />
                  {sol.team}
                </span>
                <Link href={sol.href} className="directory-link">
                  {sol.ctaLabel}
                  <Icon name="chev-start" className="icon icon-sm" />
                </Link>
              </div>
              <h3>{sol.headline}</h3>
              <p>{sol.description}</p>
              <div className="directory-specs">
                {sol.recommendedSpecs.map((chip) => (
                  <span key={chip} dir="auto">
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <AfterSalesSection mode="compact" />

      <FaqAccordion title="سؤالات متداول فروش سازمانی" items={CORPORATE_FAQS} />
    </>
  );
}
