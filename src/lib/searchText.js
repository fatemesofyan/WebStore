/** Normalize Persian and Latin search text without truncating indexed content. */
export function normalizeSearchText(value) {
  return typeof value === "string"
    ? value.normalize("NFKC").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ").replace(/\s+/gu, " ").trim().toLowerCase()
    : "";
}

export function normalizeSearchQuery(value) {
  return normalizeSearchText(typeof value === "string" ? value.slice(0, 150) : "");
}

export function searchTerms(query) {
  return normalizeSearchQuery(query).split(/\s+/u).filter(Boolean);
}

export function matchesSearch(fields, terms) {
  if (!terms.length) return true;
  const searchable = normalizeSearchText(fields.filter(Boolean).join(" "));
  return terms.every(term => searchable.includes(term));
}
