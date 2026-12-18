import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "درباره ما و تماس با آیریک",
  description:
    "درباره آیریک پردازش نوین، تأمین‌کننده تخصصی سخت‌افزار شرکت‌ها و کاربران حرفه‌ای در اصفهان و سراسر ایران — آدرس، ساعات کاری، شرایط گارانتی و راه‌های تماس.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "آیریک", href: "/" }, { label: "درباره ما" }]} />

      <div className="container mag-hero">
        <span className="eyebrow">درباره آیریک پردازش نوین</span>
        <h1>فروش و خدمات تجهیزات کامپیوتری در اصفهان</h1>
        <p className="tab-prose" style={{ marginTop: 14 }}>
          آیریک از بازار بزرگ کامپیوتر اصفهان شروع به کار کرد؛ با بیش از ۵ سال سابقه در فروش و تأمین لپ‌تاپ، کامپیوتر، مانیتور،
          تجهیزات شبکه و لوازم جانبی برای شرکت‌ها و کاربران حرفه‌ای. تمرکز ما انتخاب درست کالا، صدور پیش‌فاکتور و فاکتور رسمی،
          آماده‌سازی فنی پیش از تحویل و پشتیبانی پس از فروش است.
        </p>
        <div className="hero-ctas" style={{ marginTop: 22 }}>
          <Link href="/corporate" className="btn btn-primary">
            فروش سازمانی و تأمین شرکت‌ها
          </Link>
          <Link href="/after-sales" className="btn btn-ghost">
            خدمات پس از فروش و گارانتی
          </Link>
        </div>
      </div>

      <div className="container section-tight">
        <div className="visit-band">
          <div className="addr">
            <Icon name="pin" className="icon icon-lg" />
            <div>
              <strong className="bold" style={{ fontSize: "1rem" }}>
                آدرس فروشگاه و واحد پشتیبانی
              </strong>
              <p>
                {siteConfig.address} — {siteConfig.hours}
              </p>
            </div>
          </div>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark"
          >
            مسیر رسیدن به فروشگاه
          </a>
        </div>
      </div>

      <div className="container section" id="contact">
        <div className="section-head">
          <h2 className="section-title">تماس با ما</h2>
        </div>
        <div className="trust-strip">
          <div className="trust-item">
            <Icon name="phone" />
            <div>
              <strong>تلفن فروشگاه و واحد سازمانی</strong>
              <p>
                <a href={siteConfig.phoneHref} dir="ltr">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
          <div className="trust-item">
            <Icon name="mail" />
            <div>
              <strong>ایمیل</strong>
              <p>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>
          </div>
          <div className="trust-item">
            <Icon name="clock" />
            <div>
              <strong>ساعات کاری</strong>
              <p>{siteConfig.hours}</p>
            </div>
          </div>
          <div className="trust-item">
            <Icon name="whatsapp" />
            <div>
              <strong>واتس‌اپ</strong>
              <p>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  سفارش، پیش‌فاکتور و استعلام قیمت
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container section-tight" id="warranty">
        <div className="section-head">
          <h2 className="section-title">شرایط گارانتی و خدمات پس از فروش</h2>
          <Link href="/after-sales" className="btn btn-ghost btn-sm">
            مشاهده صفحه کامل خدمات پس از فروش
          </Link>
        </div>
        <div className="tab-prose">
          <p>
            تمامی کالاهای آیریک با ضمانت اصالت و گارانتی معتبر عرضه می‌شوند. علاوه بر پیگیری مستقیم امور گارانتی توسط تیم ما، خدمات
            ارتقای سخت‌افزار (RAM/SSD)، تست پیش از تحویل و پشتیبانی فنی در محل (در شهر اصفهان) برای شرکت‌ها و خریداران فراهم است.
          </p>
        </div>
      </div>

      <div className="container section-tight" id="returns" style={{ paddingBottom: 64 }}>
        <div className="section-head">
          <h2 className="section-title">مرجوعی و ۷ روز ضمانت تست</h2>
        </div>
        <div className="tab-prose">
          <p>
            در صورت وجود ایراد فنی یا عدم مطابقت کالا با سفارش، تا ۷ روز پس از تحویل امکان مرجوعی یا تعویض کالا وجود دارد. کالا باید بدون
            آسیب فیزیکی و همراه با جعبه و متعلقات اصلی بازگردانده شود.
          </p>
        </div>
      </div>
    </>
  );
}
