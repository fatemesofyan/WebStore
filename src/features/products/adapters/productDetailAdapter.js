const categoryLabels = { sample: "سمپل", "gift-set": "ست هدیه" };
const noteTypes = { top: "TOP", middle: "HEART", base: "BASE" };
const noteOrder = { TOP: 0, HEART: 1, BASE: 2 };
const text = (value) => typeof value === "string" ? value.trim() : "";
const list = (value) => Array.isArray(value) ? value.filter(Boolean) : [];

export function numericValue(value) {
  if ((typeof value !== "number" && typeof value !== "string") ||
    (typeof value === "string" && !value.trim())) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function positive(value) {
  const number = numericValue(value);
  return number !== null && number > 0 ? number : null;
}

function moneyValue(value) {
  const number = numericValue(value);
  return Number.isSafeInteger(number) && number > 0 ? number : null;
}

function stockValue(value) {
  const number = numericValue(value);
  return Number.isSafeInteger(number) && number >= 0 ? number : null;
}

function identifier(value) {
  if (typeof value === "number" && Number.isSafeInteger(value) && value > 0) return value;
  return text(value) || null;
}

function uniqueBy(items, keyOf) {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyOf(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function normalizeVariants(product) {
  const source = list(product.variants).filter((item) => typeof item === "object");
  const fallbackLabel = categoryLabels[product.category] ?? "حجم اصلی";
  const records = source.length ? source : [{
    id: product.variantId, sku: product.sku, label: fallbackLabel,
    price: product.price, originalPrice: product.originalPrice,
    stock: product.stock, isDefault: true,
  }];
  const normalized = records.map((item, index) => {
    const id = identifier(item.id);
    const sku = text(item.sku) || null;
    const volumeMl = positive(item.volumeMl);
    const price = moneyValue(item.price);
    const originalPrice = moneyValue(item.originalPrice);
    return {
      id, sku, volumeMl,
      key: id !== null ? `id-${id}` : sku ? `sku-${sku}` : volumeMl !== null ? `volume-${volumeMl}` : `unknown-${index}`,
      label: text(item.label) || (volumeMl !== null ? `${volumeMl.toLocaleString("fa-IR")} میل` : fallbackLabel),
      price,
      originalPrice: price !== null && originalPrice !== null && originalPrice > price ? originalPrice : null,
      stock: stockValue(item.stock),
      isDefault: item.isDefault === true,
    };
  });
  const counts = new Map();
  for (const variant of normalized) counts.set(variant.key, (counts.get(variant.key) ?? 0) + 1);
  return uniqueBy(normalized, (variant) => variant.key).map((variant) =>
    counts.get(variant.key) > 1 ? { ...variant, id: null } : variant,
  );
}

function validImageUrl(value) {
  const url = text(value);
  if (url.startsWith("/") && !url.startsWith("//") && !url.includes("\\")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === process.env.MEMORA_IMAGE_HOST?.trim() &&
      !parsed.port && !parsed.search && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function normalizeImages(product) {
  // An explicitly empty gallery means no verified image; do not substitute a different perfume.
  const source = Array.isArray(product.images) ? product.images : [{ url: product.image, isPrimary: true }];
  const images = uniqueBy(list(source).filter((item) => validImageUrl(item.url)).map((item, index) => ({
    id: String(identifier(item.id) ?? `${product.id}-image-${index}`),
    url: text(item.url),
    alt: text(item.alt) || `${product.brand} ${product.name}`,
    label: text(item.label) || "نمای محصول",
    position: numericValue(item.position) ?? index,
    isPrimary: item.isPrimary === true,
    isIllustration: item.isIllustration === true,
    rotationDegrees: numericValue(item.rotationDegrees) ?? 0,
  })), (item) => item.id).sort((a, b) => a.position - b.position);
  return images;
}

function normalizeNotes(notes) {
  return uniqueBy(list(notes).filter((item) => typeof item === "object").map((item, index) => ({
    id: String(identifier(item.id) ?? `note-${index}`),
    type: noteOrder[item.type] !== undefined ? item.type : noteTypes[item.id] ?? null,
    title: text(item.title),
    description: text(item.description),
    ingredients: uniqueBy(list(item.ingredients).map((ingredient) => ({
      id: String(identifier(ingredient?.id) ?? (typeof ingredient === "string" ? ingredient : text(ingredient?.name))),
      name: typeof ingredient === "string" ? ingredient : text(ingredient?.name),
      imageUrl: validImageUrl(ingredient?.imageUrl) ? text(ingredient.imageUrl) : null,
    })).filter((ingredient) => ingredient.name), (ingredient) => ingredient.id),
  })), (item) => item.id).sort((a, b) => (noteOrder[a.type] ?? 3) - (noteOrder[b.type] ?? 3));
}

export function normalizeAccords(accords) {
  return uniqueBy(list(accords).filter((item) => typeof item === "object" && text(item.name)).map((item) => {
    const intensity = numericValue(item.intensity);
    return {
      id: String(identifier(item.id) ?? text(item.name)),
      name: text(item.name),
      intensity: intensity !== null && intensity >= 0 && intensity <= 100 ? intensity : null,
    };
  }), (item) => item.id);
}

function normalizeRatingBreakdown(value) {
  const entries = list(value).map((item) => ({
    stars: numericValue(item.stars), count: stockValue(item.count),
  }));
  if (entries.length !== 5 || new Set(entries.map(({ stars }) => stars)).size !== 5 ||
    entries.some(({ stars, count }) => !Number.isInteger(stars) || stars < 1 || stars > 5 || count === null)) return [];
  const total = entries.reduce((sum, { count }) => sum + count, 0);
  return Number.isSafeInteger(total) && total > 0 ? entries.sort((a, b) => b.stars - a.stars) : [];
}

function normalizeReviews(reviews) {
  return uniqueBy(list(reviews).filter((item) => identifier(item.id) !== null && text(item.comment)).map((item) => {
    const rating = positive(item.rating);
    const date = text(item.createdAt);
    return {
      id: String(item.id), authorName: text(item.authorName) || "کاربر",
      comment: text(item.comment), rating: rating !== null && rating <= 5 ? rating : null,
      createdAt: date && Number.isFinite(Date.parse(date)) ? new Date(date).toISOString() : null,
      verifiedPurchase: item.verifiedPurchase === true,
    };
  }), (item) => item.id);
}

function normalizePerformance(performance) {
  return [
    ["longevity", "ماندگاری"], ["projection", "پخش بو"],
  ].flatMap(([id, name]) => {
    const item = performance?.[id];
    const label = text(item?.label);
    const intensity = numericValue(item?.intensity);
    const validIntensity = intensity !== null && intensity >= 0 && intensity <= 100 ? intensity : null;
    return label || validIntensity !== null ? [{ id, name, label, intensity: validIntensity }] : [];
  });
}

export function adaptProductDetail(product, content = {}) {
  const variants = normalizeVariants(product);
  const images = normalizeImages(product);
  const rating = positive(product.rating);
  const volumes = [...new Set(variants.map((variant) => variant.volumeMl).filter((volume) => volume !== null))].sort((a, b) => a - b);
  const specifications = uniqueBy(list(content.specifications).map((item) => ({
    label: text(item.label),
    value: typeof item.value === "number" && Number.isFinite(item.value)
      ? item.value.toLocaleString("fa-IR", { useGrouping: false }) : text(item.value),
  })).filter((item) => item.label && (item.value || item.label === "حجم‌های قابل انتخاب")), (item) => item.label)
    .filter((item) => item.label !== "حجم‌های قابل انتخاب" || volumes.length > 0)
    .map((item) => item.label === "حجم‌های قابل انتخاب"
      ? { ...item, value: `${volumes.map((volume) => volume.toLocaleString("fa-IR")).join("، ")} میل` }
      : item);
  return {
    product: {
      ...product, brand: text(product.brand), images, variants,
      rating: rating !== null && rating <= 5 ? rating : null,
      reviewCount: stockValue(product.reviewCount) ?? 0
    },
    content: {
      ...content, displayName: text(content.displayName) || product.name,
      fragranceFamily: text(content.fragranceFamily) || text(specifications.find((item) => item.label === "گروه بویایی")?.value),
      accords: normalizeAccords(content.accords),
      accordIntensityIsDemo: content.accordIntensityIsDemo === true,
      notes: normalizeNotes(content.notes), specifications,
      reviews: normalizeReviews(content.reviews),
      ratingBreakdown: normalizeRatingBreakdown(content.ratingBreakdown),
      performance: normalizePerformance(content.performance),
    },
  };
}
