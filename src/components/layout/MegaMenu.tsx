"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons/Icon";
import type { CategoryNode } from "@/lib/types";

/**
 * Desktop navigation: a single "محصولات" trigger opens one mega panel
 * listing every category as a column (heading = parent category, links =
 * its subcategories), so the whole catalog is reachable from one place.
 * Follows the ARIA APG disclosure pattern: a plain button with
 * aria-expanded/aria-controls, not role="menu" — this is site navigation
 * (a list of links), not an application menu.
 */
export function MegaMenu({ tree }: { tree: CategoryNode[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // close whenever the route changes — adjusted during render rather than in
  // an effect, per React's guidance on resetting state in response to a prop
  // change (avoids an extra render pass)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  // close on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function closeAndRefocus() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  const productsCurrent = pathname.startsWith("/products");
  const panelId = "mega-panel-products";

  return (
    <nav className="main-nav" aria-label="منوی اصلی" ref={navRef}>
      <ul className="mega-list">
        <li
          className="mega-item"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeAndRefocus();
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            className={`mega-trigger${productsCurrent ? " is-current" : ""}`}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name="grid" className="icon icon-sm" />
            محصولات
            <Icon name="chev-down" className="icon icon-sm mega-chevron" />
          </button>

          {open && (
            <div id={panelId} className="mega-panel">
              <div className="mega-panel-inner">
                <div className="mega-columns">
                  {tree.map((category) => (
                    <div key={category.slug} className="mega-column">
                      <Link href={`/products/${category.slug}`} className="mega-column-title">
                        <Icon name={category.icon} className="icon icon-sm" />
                        {category.name}
                      </Link>
                      <ul>
                        {category.children.map((child) => (
                          <li key={child.slug}>
                            <Link href={`/products/${child.slug}`}>{child.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </li>
        <li className="mega-item mega-item-plain">
          <Link href="/corporate" className={pathname.startsWith("/corporate") ? "is-current" : undefined}>
            فروش سازمانی
          </Link>
        </li>
        <li className="mega-item mega-item-plain">
          <Link href="/after-sales" className={pathname.startsWith("/after-sales") ? "is-current" : undefined}>
            خدمات پس از فروش
          </Link>
        </li>
        <li className="mega-item mega-item-plain">
          <Link href="/about" className={pathname === "/about" ? "is-current" : undefined}>
            درباره ما
          </Link>
        </li>
      </ul>
    </nav>
  );
}
