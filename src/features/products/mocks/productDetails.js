/**
 * Presentation-only product details used while the catalog is still mocked.
 * Replace these values with the product API response when the backend is ready.
 */
const detailBySlug = {
  "dior-sauvage": {
    displayName: "ساواج ادو پرفیوم",
    subtitle: "Sauvage Eau de Parfum",
    tagline: "رایحه‌ای چوبی، آروماتیک و عمیق",
    description:
      "ساواج ادو پرفیوم با ترکیبی از طراوت مرکبات و آکوردهای چوبی، رایحه‌ای قدرتمند و ماندگار را به تصویر می‌کشد. ساختار متعادل آن برای افرادی مناسب است که رایحه‌های مدرن، شاخص و پرشخصیت را می‌پسندند.",
    selectedVolume: "50",
    volumeOptions: [
      { value: "30", label: "۳۰ میل" },
      { value: "50", label: "۵۰ میل" },
      { value: "100", label: "۱۰۰ میل" },
    ],
    notes: [
      {
        title: "نت‌های آغازین",
        description: "ترنج و فلفل",
        tone: "bg-accent-gold-soft",
      },
      {
        title: "نت‌های میانی",
        description: "اسطوخودوس و ادویه‌های معطر",
        tone: "bg-brand-primary-subtle",
      },
      {
        title: "نت‌های پایه",
        description: "آمبروکسان و چوب‌های گرم",
        tone: "bg-brand-secondary/70",
      },
    ],
    specifications: [
      { label: "برند", value: "Dior" },
      { label: "نوع رایحه", value: "ادو پرفیوم" },
      { label: "گروه بویایی", value: "چوبی و آروماتیک" },
      { label: "مناسب برای", value: "آقایان" },
      { label: "حجم‌های نمایشی", value: "۳۰، ۵۰ و ۱۰۰ میل" },
    ],
  },
};

export function getProductDetailContent(product) {
  return (
    detailBySlug[product.slug] ?? {
      displayName: product.name,
      subtitle: product.name,
      tagline: product.shortDescription,
      description:
        "توضیحات تکمیلی این محصول پس از اتصال اطلاعات کاتالوگ نمایش داده می‌شود.",
      selectedVolume: "50",
      volumeOptions: [
        { value: "30", label: "۳۰ میل" },
        { value: "50", label: "۵۰ میل" },
        { value: "100", label: "۱۰۰ میل" },
      ],
      notes: [
        {
          title: "نت‌های آغازین",
          description: "اطلاعات پس از تکمیل کاتالوگ",
          tone: "bg-accent-gold-soft",
        },
        {
          title: "نت‌های میانی",
          description: "اطلاعات پس از تکمیل کاتالوگ",
          tone: "bg-brand-primary-subtle",
        },
        {
          title: "نت‌های پایه",
          description: "اطلاعات پس از تکمیل کاتالوگ",
          tone: "bg-brand-secondary/70",
        },
      ],
      specifications: [
        { label: "برند", value: product.brand },
        { label: "نام محصول", value: product.name },
        { label: "دسته‌بندی", value: "عطر و ادکلن" },
      ],
    }
  );
}
