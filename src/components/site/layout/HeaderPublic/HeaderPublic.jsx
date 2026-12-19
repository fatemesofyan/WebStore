import { getMobileCategories } from "./services/mobileCategoryService";
import AnnouncementBar from "./components/AnnouncementBar/AnnouncementBar";
import DesktopNavbar from "./components/DesktopNavbar/DesktopNavbar";
import MobileNavbar from "./components/MobileNavbar/MobileNavbar";

export default async function HeaderPublic({ cartCount = 0 }) {
  const categories = await getMobileCategories();
  return (
    <header data-site-header className="sticky top-0 z-50 w-full bg-surface-elevated">
      <AnnouncementBar />
      <DesktopNavbar cartCount={cartCount} />
      <MobileNavbar cartCount={cartCount} categories={categories} />
    </header>
  );
}
