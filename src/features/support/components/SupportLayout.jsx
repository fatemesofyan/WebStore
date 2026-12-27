import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import { supportLinkLabels } from "../data/helpContent";
import styles from "./Support.module.css";

export default function SupportLayout({ title, description, related = [], children }) {
  return (
    <div className={styles.page} data-support-page>
      <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
        <Link href={ROUTES.HOME}>خانه</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
      </nav>
      <header className={styles.hero}>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className={styles.content}>{children}</div>
      {related.length > 0 && (
        <nav className={styles.related} aria-label="راهنماهای مرتبط">
          <h2>راهنماهای مرتبط</h2>
          <div className={styles.links}>
            {related.map(href => <Link key={href} href={href}>{supportLinkLabels[href]}<FiArrowLeft size={16} aria-hidden="true" /></Link>)}
          </div>
        </nav>
      )}
    </div>
  );
}
