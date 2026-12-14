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

export function createAuthService({ loginUrl, registerUrl, fetcher = globalThis.fetch } = {}) {
  async function submit(action, payload) {
    const endpoint = action === "login" ? loginUrl : registerUrl;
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
      if (!response.ok) {
        const message = response.status === 429 ? messages.rateLimit
          : [400, 401, 403, 409, 422].includes(response.status) ? messages[action] : messages.server;
        return { success: false, message };
      }
      const result = await response.json();
      // Do not assume HTTP 200 alone means authentication/registration succeeded.
      if (result?.success !== true) return { success: false, message: messages[action] };
      return { success: true };
    } catch {
      return { success: false, message: messages.network };
    } finally {
      clearTimeout(timeout);
    }
  }
  return {
    login: (payload) => submit("login", payload),
    register: (payload) => submit("register", payload),
  };
}

const authService = createAuthService({
  loginUrl: process.env.NEXT_PUBLIC_MEMORA_LOGIN_URL,
  registerUrl: process.env.NEXT_PUBLIC_MEMORA_REGISTER_URL,
});
export default authService;
