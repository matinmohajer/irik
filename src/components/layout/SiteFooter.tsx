import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-columns">
          <div className="footer-identity">
            <Logo />
            <strong>{siteConfig.legalName}</strong>
            <address>{siteConfig.address}</address>
          </div>
          <nav aria-label="دسترسی سریع">
            <h2>دسترسی سریع</h2>
            <Link href="/#catalog">محصولات</Link>
            <Link href="/magazine">مجله آیریک</Link>
            <Link href="/about">درباره ما</Link>
          </nav>
          <div>
            <h2>تماس با آیریک</h2>
            <div className="footer-contact">
              <a href={siteConfig.phoneHref} dir="ltr">{siteConfig.phoneDisplay}</a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">واتس‌اپ</a>
            </div>
            <a href={`mailto:${siteConfig.email}`} dir="ltr">{siteConfig.email}</a>
            <p>{siteConfig.hours}</p>
          </div>
        </div>
        <p className="footer-rights">© {siteConfig.legalName}</p>
      </div>
    </footer>
  );
}
