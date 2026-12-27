// A development-only UX simulator. No credentials, real accounts or tokens persist.
export const DEMO_LOGIN = Object.freeze({ identifier: "demo@example.com", password: "MemoraDemo123" });
export const DEMO_SESSION_KEY = "memora.demo.expiresAt";
export const DEMO_DURATION = 30 * 60 * 1000;
const demoUser = Object.freeze({ id: "demo-customer", firstName: "مشتری", lastName: "آزمایشی", email: DEMO_LOGIN.identifier, mobile: "" });

export function createDemoAuthService({ storage, now = Date.now } = {}) {
  let expiresAt = 0;
  let storageAvailable = Boolean(storage);
  function readExpiry() {
    try { return storageAvailable ? Number(storage.getItem(DEMO_SESSION_KEY)) : expiresAt; }
    catch { storageAvailable = false; return expiresAt; }
  }
  function writeExpiry(value) {
    expiresAt = value;
    try {
      if (value) storage?.setItem(DEMO_SESSION_KEY, String(value));
      else storage?.removeItem(DEMO_SESSION_KEY);
    } catch { storageAvailable = false; /* Memory-only fallback for blocked storage. */ }
  }
  return {
    async session() {
      const expiry = readExpiry();
      if (!Number.isFinite(expiry) || expiry <= now() || expiry > now() + DEMO_DURATION) {
        writeExpiry(0);
        return { status: "guest" };
      }
      return { status: "authenticated", user: { ...demoUser }, expiresAt: expiry };
    },
    async login({ identifier, password }) {
      if (identifier !== DEMO_LOGIN.identifier || password !== DEMO_LOGIN.password) {
        return { success: false, message: "برای ورود آزمایشی از اطلاعات نمونه نمایش‌داده‌شده استفاده کنید." };
      }
      writeExpiry(now() + DEMO_DURATION);
      return { success: true };
    },
    async register() { return { success: true }; },
    async logout() { writeExpiry(0); return { success: true }; },
  };
}
