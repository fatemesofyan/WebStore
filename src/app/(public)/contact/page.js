import ContactPage from "@/features/support/components/ContactPage";
import { getContactChannels } from "@/features/support/services/contactConfig";
import { ROUTES } from "@/config/routes";

export const metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباط با ممورا و راهنمای پیگیری پرسش‌ها.",
  alternates: { canonical: ROUTES.CONTACT },
};

export default function ContactRoute() {
  return <ContactPage channels={getContactChannels()} />;
}
