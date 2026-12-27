import AboutPage from "@/features/about/components/AboutPage";
import { ROUTES } from "@/config/routes";

export const metadata = {
  title: "درباره ما",
  description: "با نگاه ممورا، فروشگاه اینترنتی عطر و ادکلن، و راهنمای انتخاب آگاهانه رایحه آشنا شوید.",
  alternates: { canonical: ROUTES.ABOUT },
};

export default function AboutRoute() {
  return <AboutPage />;
}
