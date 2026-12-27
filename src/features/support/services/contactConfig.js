// Server-side deployment configuration; no invented contact details.
export function getContactChannels(env = process.env) {
  const email = env.MEMORA_SUPPORT_EMAIL?.trim();
  const phone = env.MEMORA_SUPPORT_PHONE?.trim();
  const channels = [];
  if (email && /^[^\s@?&#/]+@[^\s@?&#/]+\.[^\s@?&#/]+$/.test(email)) {
    channels.push({ kind: "email", label: "ایمیل پشتیبانی", value: email, href: "mailto:" + email });
  }
  if (phone && /^\+?[0-9][0-9\s()-]{5,22}$/.test(phone)) {
    channels.push({ kind: "phone", label: "تلفن پشتیبانی", value: phone, href: "tel:" + phone.replace(/[\s()-]/g, "") });
  }
  return channels;
}
