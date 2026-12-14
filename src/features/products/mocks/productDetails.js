/**
 * Mock product-detail content. The UI consumes a normalized product shape;
 * replace this data source with the product-detail API without changing UI.
 */
// Illustrations are local preview assets; the API can provide its own imageUrl.
function ingredient(id, name, hasImage = true) {
  return { id, name, imageUrl: hasImage ? `/images/fragrance-notes/${id}.webp` : null };
}

const detailBySlug = {
  "miss-dior-blooming-bouquet": {
    displayName: "میس دیور بلومینگ بوکه",
    subtitle: "Miss Dior Blooming Bouquet Eau de Toilette",
    tagline: "رایحه‌ای گلی و لطیف با طراوت مرکبات",
    description: "این ادو تویلت با طراوت ترنج، قلبی از رز دمشقی و گل صدتومانی و پایانی از مشک سفید، حس یک دسته‌گل سبک و تازه را تداعی می‌کند.",
    accords: [
      { id: "floral", name: "گلی" },
      { id: "citrus", name: "مرکباتی" },
      { id: "musky", name: "مشکی" },
    ],
    notes: [
      { id: "top", title: "نت‌های آغازین", ingredients: [ingredient("bergamot", "ترنج")] },
      { id: "middle", title: "نت‌های میانی", ingredients: [ingredient("damask-rose", "رز دمشقی", false), ingredient("peony", "گل صدتومانی", false)] },
      { id: "base", title: "نت‌های پایه", ingredients: [ingredient("white-musk", "مشک سفید", false)] },
    ],
    specifications: [
      { label: "برند", value: "Dior" },
      { label: "نام لاتین", value: "Miss Dior Blooming Bouquet" },
      { label: "غلظت", value: "ادو تویلت" },
      { label: "گروه بویایی", value: "گلی" },
    ],
  },
  "coco-mademoiselle-intense": {
    displayName: "کوکو مادمازل اینتنس",
    subtitle: "Coco Mademoiselle Eau de Parfum Intense",
    tagline: "رایحه‌ای کهربایی و چوبی با شخصیت گرم",
    description: "در نسخه اینتنس، نعناع هندی در کنار وانیل و دانه تونکا برجسته است. طراوت مرکبات و قلب گلی رز و یاس در برابر گرمای پایه قرار می‌گیرند.",
    accords: [
      { id: "amber", name: "کهربایی" },
      { id: "woody", name: "چوبی" },
      { id: "vanilla", name: "وانیلی" },
      { id: "floral", name: "گلی" },
    ],
    notes: [
      { id: "top", title: "نت‌های آغازین", ingredients: [ingredient("orange", "پرتقال"), ingredient("bergamot", "ترنج")] },
      { id: "middle", title: "نت‌های میانی", ingredients: [ingredient("may-rose", "رز (تصویر نمونه)"), ingredient("jasmine", "یاس")] },
      { id: "base", title: "نت‌های پایه", ingredients: [ingredient("patchouli", "نعناع هندی"), ingredient("vanilla", "وانیل"), ingredient("tonka", "دانه تونکا", false)] },
    ],
    specifications: [
      { label: "برند", value: "Chanel" },
      { label: "نام لاتین", value: "Coco Mademoiselle Eau de Parfum Intense" },
      { label: "غلظت", value: "ادو پرفیوم اینتنس" },
      { label: "گروه بویایی", value: "کهربایی و چوبی" },
    ],
  },
  "dior-sauvage": {
    displayName: "ساواج ادو پرفیوم",
    subtitle: "Sauvage Eau de Parfum",
    tagline: "رایحه‌ای مرکباتی، ادویه‌ای و وانیلی",
    description:
      "ساواج ادو پرفیوم با طراوت ترنج کالابریایی آغاز می‌شود و در ادامه با آکوردهای ادویه‌ای و آروماتیک به قلبی گرم می‌رسد. وانیل پاپوآ گینه نو و آمبروکسان در پایان، امضایی عمیق و متمایز به رایحه می‌دهند.",
    // Preview scores only; not verified olfactory measurements.
    accordIntensityIsDemo: true,
    accords: [
      { id: "citrus", name: "مرکباتی", intensity: 82 },
      { id: "spicy", name: "ادویه‌ای", intensity: 74 },
      { id: "aromatic", name: "آروماتیک", intensity: 61 },
      { id: "vanilla", name: "وانیلی", intensity: 49 },
    ],
    notes: [
      {
        id: "top",
        title: "نت‌های آغازین",
        description: "شروعی درخشان، مرکباتی و کمی تند",
        ingredients: [ingredient("bergamot", "ترنج کالابریایی")],
      },
      {
        id: "middle",
        title: "نت‌های میانی",
        description: "قلبی ادویه‌ای و آروماتیک",
        ingredients: [ingredient("sichuan-pepper", "فلفل سیچوان"), ingredient("lavender", "اسطوخودوس"), ingredient("star-anise", "انیسون ستاره‌ای")],
      },
      {
        id: "base",
        title: "نت‌های پایه",
        description: "پایانی گرم، دودی و عمیق",
        ingredients: [ingredient("vanilla", "وانیل پاپوآ گینه نو"), ingredient("ambroxan", "آمبروکسان", false)],
      },
    ],
    specifications: [
      { label: "برند", value: "Dior" },
      { label: "نام لاتین", value: "Sauvage Eau de Parfum" },
      { label: "سال عرضه", value: "۲۰۱۸" },
      { label: "عطرساز", value: "فرانسوا دماشی" },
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
    // Preview scores only; not verified olfactory measurements.
    accordIntensityIsDemo: true,
    accords: [
      { id: "amber", name: "کهربایی", intensity: 90 },
      { id: "floral", name: "گلی", intensity: 76 },
      { id: "woody", name: "چوبی", intensity: 64 },
      { id: "citrus", name: "مرکباتی", intensity: 48 },
    ],
    notes: [
      {
        id: "top",
        title: "نت‌های آغازین",
        description: "شروعی شاداب و درخشان",
        ingredients: [ingredient("orange", "پرتقال")],
      },
      {
        id: "middle",
        title: "نت‌های میانی",
        description: "قلبی لطیف و گلی",
        ingredients: [ingredient("jasmine", "یاس"), ingredient("may-rose", "رز ماه مه")],
      },
      {
        id: "base",
        title: "نت‌های پایه",
        description: "پایانی کهربایی و چوبی",
        ingredients: [ingredient("patchouli", "نعناع هندی"), ingredient("vetiver", "خس‌خس")],
      },
    ],
    specifications: [
      { label: "برند", value: "Chanel" },
      { label: "نام لاتین", value: "Coco Mademoiselle Eau de Parfum" },
      { label: "سال عرضه", value: "۲۰۰۱" },
      { label: "عطرساز", value: "ژاک پولژ" },
      { label: "غلظت", value: "ادو پرفیوم" },
      { label: "گروه بویایی", value: "کهربایی و چوبی" },
      { label: "مناسب برای", value: "بانوان" },
      { label: "حجم‌های قابل انتخاب", value: "۳۰، ۵۰ و ۱۰۰ میل" },
    ],
  },
};

const formatDetails = {
  "miss-dior-gift-set": { displayName: "ست هدیه میس دیور", referenceSlug: "miss-dior-blooming-bouquet", description: "ست هدیه از مجموعه میس دیور برای هدیه دادن. نسخه دقیق عطر، تعداد اقلام و حجم آن‌ها باید با کالای موجود تطبیق داده شود." },
  "coco-mademoiselle-gift-set": { displayName: "ست هدیه کوکو مادمازل", referenceSlug: "coco-mademoiselle", description: "ست هدیه از مجموعه کوکو مادمازل. اقلام داخل بسته، نسخه رایحه و حجم نهایی پس از تأیید کاتالوگ مشخص می‌شوند." },
  "miss-dior-sample": { displayName: "سمپل میس دیور", referenceSlug: "miss-dior-blooming-bouquet", description: "سمپل برای آشنایی با رایحه مجموعه میس دیور قبل از انتخاب بطری کامل. حجم و نسخه دقیق سمپل هنوز تأیید نشده است." },
  "coco-mademoiselle-sample": { displayName: "سمپل کوکو مادمازل", referenceSlug: "coco-mademoiselle", description: "سمپل برای تجربه رایحه مجموعه کوکو مادمازل پیش از خرید بطری کامل. حجم و نسخه دقیق سمپل هنوز تأیید نشده است." },
};

export function getProductDetailContent(product) {
  const categoryLabels = {
    perfume: "عطر و ادکلن",
    "gift-set": "ست هدیه",
    sample: "سمپل",
  };

  const format = formatDetails[product.slug];
  if (format) {
    const reference = detailBySlug[format.referenceSlug];
    return {
      displayName: format.displayName,
      subtitle: product.name,
      tagline: product.shortDescription,
      description: format.description,
      fragranceFamily: reference.specifications.find(({ label }) => label === "گروه بویایی")?.value,
      fragranceReference: reference.subtitle,
      accords: reference.accords.map(({ id, name }) => ({ id, name })),
      notes: reference.notes,
      specifications: [
        { label: "برند", value: product.brand },
        { label: "نام لاتین", value: product.name },
        { label: "دسته‌بندی", value: categoryLabels[product.category] },
        { label: "رایحه مرجع (آزمایشی)", value: reference.subtitle },
        { label: "حجم و نسخه نهایی", value: "نیازمند تأیید کاتالوگ" },
      ],
    };
  }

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
