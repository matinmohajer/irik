import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { discountPercent, formatPercent, formatToman } from "@/lib/format";
import { isSvgPath } from "@/lib/image";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import type { Product } from "@/lib/types";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const href = `/product/${product.slug}`;
  const onSale = product.price > 0 && !!product.regularPrice && product.regularPrice > product.price;
  const image = product.images[0];

  const [model, ...configuration] = product.name.split(" | ");
  const specs = compact && configuration.length
    ? configuration.slice(0, 3)
    : compact
      ? product.specChips.filter((spec) => !product.name.includes(spec)).slice(0, 2)
      : product.specChips;

  return (
    <article className={compact ? "card card-compact" : "card"}>
      <div className="card-media">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width: 1080px) 50vw, (max-width: 1280px) 25vw, 300px"
            style={{ objectFit: "contain" }}
            unoptimized={isSvgPath(image)}
          />
        ) : (
          <Icon name={product.icon} />
        )}
        {!compact && (
          <div className="card-badges">
            {onSale && <span className="badge badge-sale">{formatPercent(discountPercent(product.regularPrice!, product.price))} تخفیف</span>}
            {product.isNew && <span className="badge badge-new">جدید</span>}
            {product.isBestSeller && <span className="badge badge-accent">پرفروش</span>}
          </div>
        )}
      </div>
      <div className="card-body">
        {product.brand && <span className="card-brand">{product.brand}</span>}
        <h3 className="card-title">
          <Link href={href} className="card-link-overlay">
            {compact ? model : product.name}
          </Link>
        </h3>
        {specs.length > 0 && (
          <div className="card-specs">
            {specs.map((spec) => (
              <span dir="auto" key={spec} className="chip">
                {spec}
              </span>
            ))}
          </div>
        )}
        {!compact && <span className={`stock${product.inStock ? "" : " out"}`}>{product.inStock ? "موجود در انبار" : "اتمام موجودی"}</span>}
        <div className="card-foot">
          <div className="price-wrap">
            {onSale && <span className="price price-was">{formatToman(product.regularPrice!)}</span>}
            <span className="price price-now">{product.price > 0 ? formatToman(product.price) : "استعلام قیمت"}</span>
          </div>
          <a
            href={whatsappHref(`سلام، درباره «${product.name}» سؤال داشتم.\n${siteConfig.url}${href}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="card-wa"
            aria-label={`استعلام ${product.name} در واتس‌اپ`}
          >
            <Icon name="whatsapp" className="icon" />
            {compact && <span>استعلام</span>}
          </a>
        </div>
      </div>
    </article>
  );
}
