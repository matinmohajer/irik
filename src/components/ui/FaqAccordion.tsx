import { Icon } from "@/components/icons/Icon";
import type { FaqItem } from "@/lib/b2b-data";

export function FaqAccordion({
  title = "سؤالات متداول",
  subtitle,
  items,
}: {
  title?: string;
  subtitle?: string;
  items: FaqItem[];
}) {
  return (
    <section className="container section" aria-label={title}>
      <div className="section-head">
        <div>
          <span className="kicker">پرسش و پاسخ</span>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-sub">{subtitle}</p>}
        </div>
      </div>

      <div className="faq-list">
        {items.map((item, idx) => (
          <details key={item.question} className="faq-item" open={idx === 0}>
            <summary className="faq-summary">
              <span>{item.question}</span>
              <Icon name="chev-down" className="icon icon-sm faq-chev" />
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
