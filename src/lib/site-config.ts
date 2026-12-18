export const siteConfig = {
  name: "آیریک",
  legalName: "آیریک پردازش نوین",
  tagline: "فروش و تأمین تجهیزات کامپیوتری در اصفهان",
  description: "کاتالوگ لپ‌تاپ، مانیتور و قطعات کامپیوتر آیریک پردازش نوین در اصفهان. مشاهده قیمت‌ها، استعلام در واتس‌اپ و ثبت درخواست خرید سازمانی.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://irick.ir",
  phoneDisplay: "۰۹۱۳ ۵۰۰ ۲۱۶۵",
  phoneHref: "tel:09135002165",
  phoneE164: "+989135002165",
  /** international format, digits only — what wa.me expects */
  whatsappNumber: "989135002165",
  email: "info@irick.ir",
  address: "اصفهان، خ طالقانی، بازار بزرگ طالقانی، پلاک ۲۰۱",
  city: "اصفهان",
  country: "IR",
  hours: "شنبه تا پنجشنبه، ۹ الی ۲۰",
} as const;

/** Click-to-chat link for the store's WhatsApp, optionally with a prefilled message. */
export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
