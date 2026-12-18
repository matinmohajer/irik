import { Icon } from "@/components/icons/Icon";
import { Logo } from "@/components/layout/Logo";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import type { CategoryNode } from "@/lib/types";

export function SiteHeader({ categoryTree }: { categoryTree: CategoryNode[] }) {
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-row">
          <div className="header-brand">
            <MobileNav tree={categoryTree} />
            <Logo />
          </div>
          <form action="/search" method="get" className="site-search" role="search">
            <input type="search" name="q" placeholder="جستجوی محصول، مدل یا برند" aria-label="جستجوی محصول، مدل یا برند" required />
            <button type="submit" aria-label="جستجو">
              <Icon name="search" />
            </button>
          </form>
          <div className="header-contacts">
            <a href={siteConfig.phoneHref} className="header-call" aria-label={`تماس با آیریک ${siteConfig.phoneDisplay}`}>
              <Icon name="phone" />
              <span className="header-number" dir="ltr">{siteConfig.phoneDisplay}</span>
              <span className="header-call-label">تماس</span>
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="گفتگو در واتس‌اپ">
              <Icon name="whatsapp" />
            </a>
          </div>
        </div>
        <MegaMenu tree={categoryTree} />
      </div>
    </header>
  );
}
