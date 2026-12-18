import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { ProductCard } from "@/components/product/ProductCard";
import { getCategories, getFeaturedProducts } from "@/lib/data";

const shortcuts = [
  ["laptop", "لپ‌تاپ"],
  ["monitor", "مانیتور"],
  ["parts", "قطعات کامپیوتر"],
  ["storage", "ذخیره‌سازی"],
  ["network", "شبکه"],
  ["accessories", "لوازم جانبی"],
];

export async function HomeCatalog() {
  const [categories, products] = await Promise.all([getCategories(), getFeaturedProducts(4)]);
  const bySlug = new Map(categories.map((category) => [category.slug, category]));

  return (
    <section id="catalog" aria-labelledby="categories-title">
      <h2 id="categories-title">دسته‌بندی محصولات</h2>
      <nav className="home-categories" aria-labelledby="categories-title">
        {shortcuts.map(([slug, label]) => {
          const category = bySlug.get(slug);
          if (!category) return null;
          return (
            <Link key={category.id} href={`/products/${category.slug}`}>
              <Icon name={category.icon} />
              {label}
            </Link>
          );
        })}
      </nav>
      {products.length > 0 && (
        <>
          <h2 className="home-featured-title">محصولات منتخب</h2>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
