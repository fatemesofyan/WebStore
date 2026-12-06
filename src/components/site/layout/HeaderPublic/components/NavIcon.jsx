import {
  FiSearch,
  FiHome,
  FiGrid,
  FiShoppingBag,
  FiUser,
  FiHeart,
  FiX,
  FiChevronLeft,
} from "react-icons/fi";

const icons = {
  search: FiSearch,
  home: FiHome,
  grid: FiGrid,
  bag: FiShoppingBag,
  user: FiUser,
  heart: FiHeart,
  close: FiX,
  chevron: FiChevronLeft,
};

export default function NavIcon({
  name,
  className = "size-6.5",
  ...props
}) {
  const Icon = icons[name];

  if (!Icon) return null;

  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      strokeWidth={1.3}
      className={className}
      {...props}
    />
  );
}