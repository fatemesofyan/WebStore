import { getMobileCategories } from "./services/mobileCategoryService";
import AnnouncementBar from "./components/AnnouncementBar/AnnouncementBar";
import DesktopNavbar from "./components/DesktopNavbar/DesktopNavbar";
import MobileNavbar from "./components/MobileNavbar/MobileNavbar";

export default async function HeaderPublic() {
  const categories = await getMobileCategories();
  return (
    <header data-site-header className="sticky top-0 z-50 w-full bg-surface-elevated">
      <AnnouncementBar />
      <DesktopNavbar />
      <MobileNavbar categories={categories} />
    </header>
  );
}
