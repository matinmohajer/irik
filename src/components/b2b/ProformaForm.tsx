"use client";

import { useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { siteConfig, whatsappHref } from "@/lib/site-config";

const EQUIPMENT_OPTIONS = [
  "لپ‌تاپ سازمانی / فنی",
  "کامپیوتر آماده یا اسمبل اختصاصی",
  "مانیتور اداری / طراحی",
  "تجهیزات شبکه و ذخیره‌سازی",
  "لوازم جانبی تعدادی",
  "ارتقای RAM و SSD (CTO)",
];

const QUANTITY_OPTIONS = [
  "۱ تا ۵ دستگاه",
  "۵ تا ۲۰ دستگاه",
  "۲۰ تا ۵۰ دستگاه",
  "بالای ۵۰ دستگاه",
];

export function ProformaForm() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [city, setCity] = useState("اصفهان");
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>(["لپ‌تاپ سازمانی / فنی"]);
  const [quantity, setQuantity] = useState(QUANTITY_OPTIONS[1]);
  const [officialInvoice, setOfficialInvoice] = useState(true);
  const [creditPayment, setCreditPayment] = useState(false);
  const [onsiteService, setOnsiteService] = useState(true);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  function toggleEquipment(item: string) {
    setSelectedEquipment((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  const message = [
    "سلام، درخواست پیش‌فاکتور سازمانی از وب‌سایت آیریک دارم:",
    companyName.trim() ? `نام شرکت / سازمان: ${companyName.trim()}` : null,
    contactName.trim() ? `نام رابط: ${contactName.trim()}` : null,
    city.trim() ? `شهر: ${city.trim()}` : null,
    selectedEquipment.length > 0 ? `تجهیزات موردنیاز: ${selectedEquipment.join("، ")}` : null,
    `تعداد تقریبی: ${quantity}`,
    `فاکتور رسمی (ارزش افزوده): ${officialInvoice ? "بله" : "خیر / عادی"}`,
    creditPayment ? "درخواست بررسی شرایط پرداخت چکی / اعتباری: بله" : null,
    onsiteService ? "نیاز به تست، ارتقا یا نصب در محل: بله" : null,
    notes.trim() ? `توضیحات / مدل‌های مدنظر:\n${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="proforma-card bracket">
      <div className="proforma-head">
        <span className="kicker">فروش سازمانی</span>
        <h2>درخواست پیش‌فاکتور</h2>
        <p>مشخصات سفارش شرکت را وارد کنید تا متن درخواست آماده شود و در واتس‌اپ ارسال کنید.</p>
      </div>

      <div className="proforma-grid">
        <label className="form-field">
          <span>نام شرکت یا سازمان</span>
          <input
            type="text"
            placeholder="مثلاً: شرکت فنی مهندسی..."
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </label>

        <label className="form-field">
          <span>نام و سمت رابط</span>
          <input
            type="text"
            placeholder="مثلاً: مهندس رضایی — واحد IT / خرید"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
          />
        </label>

        <label className="form-field">
          <span>شهر مقصد</span>
          <input
            type="text"
            placeholder="اصفهان، تهران، ..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>

        <label className="form-field">
          <span>تعداد تقریبی سفارش</span>
          <select className="form-select" value={quantity} onChange={(e) => setQuantity(e.target.value)}>
            {QUANTITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-section">
        <span className="form-label">تجهیزات موردنیاز</span>
        <div className="toggle-chips">
          {EQUIPMENT_OPTIONS.map((item) => {
            const active = selectedEquipment.includes(item);
            return (
              <button
                key={item}
                type="button"
                className={`toggle-chip${active ? " is-active" : ""}`}
                aria-pressed={active}
                onClick={() => toggleEquipment(item)}
              >
                {active && <Icon name="check" className="icon icon-sm" />}
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-section">
        <span className="form-label">شرایط و خدمات موردنیاز</span>
        <div className="proforma-checks">
          <label className="proforma-check">
            <input type="checkbox" checked={officialInvoice} onChange={(e) => setOfficialInvoice(e.target.checked)} />
            <span>نیاز به فاکتور رسمی (ارزش افزوده)</span>
          </label>
          <label className="proforma-check">
            <input type="checkbox" checked={creditPayment} onChange={(e) => setCreditPayment(e.target.checked)} />
            <span>بررسی شرایط پرداخت چکی / اعتباری شرکتی</span>
          </label>
          <label className="proforma-check">
            <input type="checkbox" checked={onsiteService} onChange={(e) => setOnsiteService(e.target.checked)} />
            <span>ارتقای RAM/SSD، آماده‌سازی یا نصب در محل</span>
          </label>
        </div>
      </div>

      <label className="form-field" style={{ marginTop: 16 }}>
        <span>لیست مدل‌ها، کاربری نرم‌افزارها یا بودجه پیشنهادی (اختیاری)</span>
        <textarea
          rows={3}
          placeholder="مثلاً: ۱۰ دستگاه لپ‌تاپ Core i5 با ۱۶ گیگ رم برای واحد مالی + ۳ مانیتور ۲۷ اینچ IPS..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>

      <div className="proforma-actions">
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
        >
          <Icon name="whatsapp" className="icon" />
          ارسال درخواست پیش‌فاکتور در واتس‌اپ
        </a>
        <button type="button" className="btn btn-ghost" onClick={handleCopy}>
          <Icon name={copied ? "check" : "copy"} className="icon icon-sm" />
          {copied ? "متن درخواست کپی شد" : "کپی متن درخواست"}
        </button>
        <a href={siteConfig.phoneHref} className="btn btn-dark">
          <Icon name="phone" className="icon icon-sm" />
          تماس مستقیم: <span dir="ltr">{siteConfig.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
