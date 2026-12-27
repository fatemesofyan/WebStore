const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^09\d{9}$/;

export function normalizeDigits(value) {
  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function normalizeMobile(value) {
  return normalizeDigits(value).replace(/[\s()-]/g, "").replace(/^(?:\+98|0098)/, "0");
}

const read = (form, key) => String(form.get(key) ?? "");
const validEmail = (email) => email.length <= 254 && emailPattern.test(email);

export function validateLogin(form) {
  const rawIdentifier = read(form, "identifier").trim();
  const identifier = rawIdentifier.includes("@") ? rawIdentifier : normalizeMobile(rawIdentifier);
  const password = read(form, "password");
  const errors = {};
  if (!validEmail(identifier) && !mobilePattern.test(identifier)) {
    errors.identifier = "ایمیل یا شماره موبایل معتبر وارد کنید.";
  }
  if (!password) errors.password = "رمز عبور را وارد کنید.";
  else if (password.length > 128) errors.password = "رمز عبور بیش از حد طولانی است.";
  return { errors, payload: { identifier, password, rememberMe: form.get("rememberMe") === "on" } };
}

export function validateRegistration(form) {
  const firstName = read(form, "firstName").trim();
  const lastName = read(form, "lastName").trim();
  const email = read(form, "email").trim();
  const mobile = normalizeMobile(read(form, "mobile"));
  const password = read(form, "password");
  const confirmPassword = read(form, "confirmPassword");
  const errors = {};
  if (!firstName || firstName.length > 80) errors.firstName = "نام را وارد کنید (حداکثر ۸۰ نویسه).";
  if (!lastName || lastName.length > 80) errors.lastName = "نام خانوادگی را وارد کنید (حداکثر ۸۰ نویسه).";
  if (!validEmail(email)) errors.email = "ایمیل معتبر وارد کنید.";
  if (mobile && !mobilePattern.test(mobile)) errors.mobile = "شماره موبایل معتبر وارد کنید.";
  if (password.length < 8 || password.length > 128) {
    errors.password = "رمز عبور باید بین ۸ تا ۱۲۸ نویسه باشد.";
  } else if (!password.trim()) {
    errors.password = "رمز عبور نمی‌تواند فقط فاصله باشد.";
  }
  if (!confirmPassword || confirmPassword !== password) errors.confirmPassword = "تکرار رمز عبور باید با رمز عبور یکسان باشد.";
  return { errors, payload: { firstName, lastName, email, ...(mobile ? { mobile } : {}), password } };
}
