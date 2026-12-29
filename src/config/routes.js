

export const ROUTES = Object.freeze({
  // ========================
  // Public Routes
  // ========================

  HOME: "/",

  PRODUCTS: "/products",

  PRODUCT_COLLECTION: (key) =>
    `/products?collection=${encodeURIComponent(key)}`,

  PRODUCT_DETAIL: (slug) =>
    `/products/${encodeURIComponent(slug)}`,

  CATEGORY: {
    ROOT: "/category",

    WOMEN: "/category/women",

    MEN: "/category/men",

    DETAIL: (slug) =>
      `/category/${encodeURIComponent(slug)}`,
  },

  BRANDS: "/brands",

  BRAND_DETAIL: (slug) =>
    `/brands/${encodeURIComponent(slug)}`,

  SEARCH: "/search",

  PERFUME_FINDER: "/perfumeFinder",

  ABOUT: "/about",

  CONTACT: "/contact",

  HELP: {
    POLICY: "/help/policy",
    RETURNS: "/help/returns",
    SHIPPING: "/help/shipping",
    AUTHENTICITY: "/help/authenticity",
    PAYMENT: "/help/payment",
  },

  BLOG: "/blog",

  BLOG_DETAIL: (slug) =>
    `/blog/${encodeURIComponent(slug)}`,

  // ========================
  // Customer Routes
  // ========================

  ACCOUNT: "/account",
  ACCOUNT_PROFILE: "/account/profile",
  ACCOUNT_ORDERS: "/account/orders",
  ACCOUNT_ADDRESSES: "/account/addresses",

  FAVORITES: "/favorites",

  CART: "/cart",

  CHECKOUT: "/checkout",

  // ========================
  // Authentication Routes
  // ========================

  AUTH: {
    LOGIN: "/login",

    REGISTER: "/register",

    FORGOT_PASSWORD: "/forgot-password",
  },

  // ========================
  // Dashboard Routes
  // ========================

  DASHBOARD: {
    HOME: "/dashboard",

    PRODUCTS: "/dashboard/products",

    ORDERS: "/dashboard/orders",

    USERS: "/dashboard/users",

    INVENTORY: "/dashboard/inventory",

    SETTINGS: "/dashboard/settings",
  },
});