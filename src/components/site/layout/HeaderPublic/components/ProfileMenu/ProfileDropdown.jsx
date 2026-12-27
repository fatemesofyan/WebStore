import ProfileContent from "./ProfileContent";
import styles from "./ProfileMenu.module.css";

export default function ProfileDropdown({ id, ...props }) {
  return <section id={id} aria-label="منوی حساب کاربری" className={styles.dropdown}>
    <ProfileContent {...props} />
  </section>;
}
