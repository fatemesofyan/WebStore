import { ROUTES } from "../../../config/routes.js";

// Only existing storefront/customer paths, never external URLs or auth loops.
const paths = new Set(["/", "/products", "/about", "/blog", "/brands", "/search", "/contact", "/perfumeFinder", "/favorites", "/cart", "/account", "/account/profile", "/account/orders", "/account/addresses"]);
export function safeReturnTo(value, fallback = ROUTES.ACCOUNT) {
  if (typeof value !== "string" || value.length > 2048 || !value.startsWith("/") || /[\\\s\x00-\x1f\x7f]/.test(value)) return fallback;
  const path = value.split(/[?#]/, 1)[0];
  if (!paths.has(path) && !/^\/(?:products|category|blog|help)\/[a-zA-Z0-9_-]+$/.test(path) && !/^\/blog\/category\/[a-zA-Z0-9_-]+$/.test(path)) return fallback;
  return value;
}

export function authHref(route, returnTo) {
  return returnTo ? `${route}?returnTo=${encodeURIComponent(safeReturnTo(returnTo))}` : route;
}
