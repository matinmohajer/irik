"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { CLIENT_PARTNERS } from "@/lib/b2b-data";
import { isSvgPath } from "@/lib/image";

const PAGE_SIZE = 4;

export function ClientCarousel() {
  const totalPages = Math.max(1, Math.ceil(CLIENT_PARTNERS.length / PAGE_SIZE));
  const [page, setPage] = useState(0);

  const visible = CLIENT_PARTNERS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="container corp-section" aria-labelledby="clients-heading">
      <div className="corp-heading-row">
        <span className="corp-heading-line" aria-hidden="true" />
        <h2 id="clients-heading">مشتریان سازمانی و حوزه‌های همکاری</h2>
        <span className="corp-heading-line" aria-hidden="true" />
      </div>

      <div className="corp-clients-wrap">
        <button
          type="button"
          className="corp-carousel-btn"
          onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
          aria-label="گروه قبلی"
        >
          <Icon name="chev-end" className="icon" />
        </button>

        <div className="corp-clients-grid">
          {visible.map((partner) => (
            <article key={partner.id} className="corp-client-tile">
              <div className="corp-client-mark">
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={120}
                    height={44}
                    style={{ objectFit: "contain", maxHeight: 40 }}
                    unoptimized={isSvgPath(partner.logo)}
                  />
                ) : (
                  <Icon name="building" className="icon" />
                )}
              </div>
              <h3>{partner.name}</h3>
              <span>{partner.industry}</span>
              <p>{partner.scope}</p>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="corp-carousel-btn"
          onClick={() => setPage((p) => (p + 1) % totalPages)}
          aria-label="گروه بعدی"
        >
          <Icon name="chev-start" className="icon" />
        </button>
      </div>

      {totalPages > 1 && (
        <div className="corp-carousel-dots" role="tablist" aria-label="صفحات مشتریان سازمانی">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={`صفحه ${i + 1}`}
              className={`corp-carousel-dot${i === page ? " is-active" : ""}`}
              onClick={() => setPage(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
