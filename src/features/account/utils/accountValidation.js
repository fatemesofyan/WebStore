import { normalizeDigits, normalizeMobile } from "../../auth/utils/authValidation.js";
const read = (form, key) => String(form.get(key) ?? "").trim();
export function validateProfile(form) {
  const firstName = read(form, "firstName");
  const lastName = read(form, "lastName");
  const mobile = normalizeMobile(read(form, "mobile"));
  const errors = {};
  if (!firstName || firstName.length > 80) errors.firstName = "نام معتبر وارد کنید (حداکثر ۸۰ نویسه).";
  if (!lastName || lastName.length > 80) errors.lastName = "نام خانوادگی معتبر وارد کنید (حداکثر ۸۰ نویسه).";
  if (mobile && !/^09\d{9}$/.test(mobile)) errors.mobile = "شماره موبایل معتبر وارد کنید.";
  return { errors, payload: { firstName, lastName, mobile } };
}
export function validateAddress(form) {
  const title = read(form, "title");
  const recipient = read(form, "recipient");
  const mobile = normalizeMobile(read(form, "mobile"));
  const province = read(form, "province");
  const city = read(form, "city");
  const postalCode = normalizeDigits(read(form, "postalCode"));
  const address = read(form, "address");
  const errors = {};
  if (!title || title.length > 50) errors.title = "عنوان آدرس را وارد کنید (حداکثر ۵۰ نویسه).";
  if (!recipient || recipient.length > 160) errors.recipient = "نام گیرنده را وارد کنید.";
  if (!/^09\d{9}$/.test(mobile)) errors.mobile = "شماره موبایل معتبر وارد کنید.";
  if (!province || province.length > 80) errors.province = "استان را وارد کنید.";
  if (!city || city.length > 80) errors.city = "شهر را وارد کنید.";
  if (!/^\d{10}$/.test(postalCode)) errors.postalCode = "کد پستی باید ۱۰ رقم باشد.";
  if (!address || address.length > 500) errors.address = "نشانی کامل را وارد کنید (حداکثر ۵۰۰ نویسه).";
  return { errors, payload: { title, recipient, mobile, province, city, postalCode, address } };
}
