import DesktopNavbar from "./components/DesktopNavbar/DesktopNavbar";
import MobileNavbar from "./components/MobileNavbar/MobileNavbar";

export default function HeaderPublic({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 w-full bg-surface-elevated">
      <DesktopNavbar cartCount={cartCount} />
      <MobileNavbar cartCount={cartCount} />
    </header>
  );
}