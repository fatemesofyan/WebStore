/**
 * Mock product-detail content. The UI consumes a normalized product shape;
 * replace this data source with the product-detail API without changing UI.
 */
const detailBySlug = {
  "dior-sauvage": {
    displayName: "ساواج ادو پرفیوم",
    subtitle: "Sauvage Eau de Parfum",
    tagline: "رایحه‌ای مرکباتی، ادویه‌ای و وانیلی",
    description:
      "ساواج ادو پرفیوم با طراوت ترنج کالابریایی آغاز می‌شود و در ادامه با آکوردهای ادویه‌ای و آروماتیک به قلبی گرم می‌رسد. وانیل پاپوآ گینه نو و آمبروکسان در پایان، امضایی عمیق و متمایز به رایحه می‌دهند.",
    notes: [
      {
        id: "top",
        title: "نت‌های آغازین",
        description: "شروعی درخشان، مرکباتی و کمی تند",
        ingredients: ["ترنج کالابریایی"],
      },
      {
        id: "middle",
        title: "نت‌های میانی",
        description: "قلبی ادویه‌ای و آروماتیک",
        ingredients: ["فلفل سیچوان", "اسطوخودوس", "انیسون ستاره‌ای"],
      },
      {
        id: "base",
        title: "نت‌های پایه",
        description: "پایانی گرم، دودی و عمیق",
        ingredients: ["وانیل پاپوآ گینه نو", "آمبروکسان"],
      },
    ],
    specifications: [
      { label: "برند", value: "Dior" },
      { label: "غلظت", value: "ادو پرفیوم" },
      { label: "گروه بویایی", value: "مرکباتی و وانیلی" },
      { label: "مناسب برای", value: "آقایان" },
      { label: "حجم‌های قابل انتخاب", value: "۳۰، ۵۰ و ۱۰۰ میل" },
    ],
  },
  "coco-mademoiselle": {
    displayName: "کوکو مادمازل",
    subtitle: "Coco Mademoiselle Eau de Parfum",
    tagline: "رایحه‌ای کهربایی، گلی و چوبی با طراوت مرکبات",
    description:
      "کوکو مادمازل عطری کهربایی و چوبی با شخصیتی مستقل و طراوتی غیرمنتظره است. پرتقال در آغاز، یاس و رز در قلب رایحه و نعناع هندی و خس‌خس در پایان، ترکیبی متعادل و متمایز می‌سازند.",
    notes: [
      {
        id: "top",
        title: "نت‌های آغازین",
        description: "شروعی شاداب و درخشان",
        ingredients: ["پرتقال"],
      },
      {
        id: "middle",
        title: "نت‌های میانی",
        description: "قلبی لطیف و گلی",
        ingredients: ["یاس", "رز ماه مه"],
      },
      {
        id: "base",
        title: "نت‌های پایه",
        description: "پایانی کهربایی و چوبی",
        ingredients: ["نعناع هندی", "خس‌خس"],
      },
    ],
    specifications: [
      { label: "برند", value: "Chanel" },
      { label: "غلظت", value: "ادو پرفیوم" },
      { label: "گروه بویایی", value: "کهربایی و چوبی" },
      { label: "مناسب برای", value: "بانوان" },
      { label: "حجم‌های قابل انتخاب", value: "۳۰، ۵۰ و ۱۰۰ میل" },
    ],
  },
};

export function getProductDetailContent(product) {
  const categoryLabels = {
    perfume: "عطر و ادکلن",
    "gift-set": "ست هدیه",
    sample: "سمپل",
  };

  return (
    detailBySlug[product.slug] ?? {
      displayName: product.name,
      subtitle: product.name,
      tagline: product.shortDescription,
      description:
        "اطلاعات تکمیلی این محصول پس از تکمیل محتوای کاتالوگ نمایش داده می‌شود.",
      notes: [],
      specifications: [
        { label: "برند", value: product.brand },
        { label: "نام محصول", value: product.name },
        { label: "دسته‌بندی", value: categoryLabels[product.category] ?? "سایر محصولات" },
      ],
    }
  );
}
