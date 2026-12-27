const messages = {
  unavailable: "سرویس حساب کاربری هنوز فعال نشده است.",
  login: "ایمیل، شماره موبایل یا رمز عبور را بررسی کنید.",
  register: "ثبت‌نام انجام نشد. اطلاعات را بررسی و دوباره تلاش کنید.",
  rateLimit: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.",
  network: "ارتباط با سرویس برقرار نشد. دوباره تلاش کنید.",
  server: "در انجام درخواست مشکلی پیش آمد. دوباره تلاش کنید.",
};

// Only same-origin paths are accepted. A server-side proxy can later adapt the real API.
export function isAuthEndpoint(value) {
  return typeof value === "string" && /^\/(?!\/)[a-zA-Z0-9/_-]+$/.test(value);
}

export function createAuthService({ loginUrl, registerUrl, sessionUrl, logoutUrl, fetcher = globalThis.fetch } = {}) {
  async function submit(action, payload) {
    const endpoint = { login: loginUrl, register: registerUrl, logout: logoutUrl }[action];
    if (!isAuthEndpoint(endpoint)) return { success: false, message: messages.unavailable };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetcher(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        credentials: "same-origin",
        redirect: "error",
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify(payload),
      });
      if (action === "logout" && [204, 401].includes(response.status)) return { success: true };
      if (!response.ok) {
        const message = response.status === 429 ? messages.rateLimit
          : [400, 401, 403, 409, 422].includes(response.status) ? (messages[action] || messages.server) : messages.server;
        return { success: false, message };
      }
      const result = await response.json();
      // Do not assume HTTP 200 alone means authentication/registration succeeded.
      if (result?.success !== true) return { success: false, message: messages[action] || messages.server };
      return { success: true };
    } catch {
      return { success: false, message: messages.network };
    } finally {
      clearTimeout(timeout);
    }
  }
  async function session() {
    if (!isAuthEndpoint(sessionUrl)) return { status: "guest" };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetcher(sessionUrl, {
        method: "GET", headers: { Accept: "application/json" }, credentials: "same-origin",
        redirect: "error", cache: "no-store", signal: controller.signal,
      });
      if (response.status === 401) return { status: "guest" };
      if (!response.ok) return { status: "unavailable" };
      const result = await response.json();
      if (result?.authenticated === false) return { status: "guest" };
      const user = result?.user;
      if (result?.authenticated !== true || !user || typeof user.id !== "string" || !user.id ||
          typeof user.firstName !== "string" || typeof user.lastName !== "string") return { status: "unavailable" };
      return { status: "authenticated", user: { id: user.id, firstName: user.firstName, lastName: user.lastName,
        email: typeof user.email === "string" ? user.email : "", mobile: typeof user.mobile === "string" ? user.mobile : "" } };
    } catch { return { status: "unavailable" }; }
    finally { clearTimeout(timeout); }
  }
  return {
    session,
    logout: () => submit("logout", {}),
    login: (payload) => submit("login", payload),
    register: (payload) => submit("register", payload),
  };
}

const authService = createAuthService({
  loginUrl: process.env.NEXT_PUBLIC_MEMORA_LOGIN_URL,
  registerUrl: process.env.NEXT_PUBLIC_MEMORA_REGISTER_URL,
  sessionUrl: process.env.NEXT_PUBLIC_MEMORA_SESSION_URL,
  logoutUrl: process.env.NEXT_PUBLIC_MEMORA_LOGOUT_URL,
});
export default authService;
