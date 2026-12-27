import SupportLayout from "./SupportLayout";
import styles from "./Support.module.css";

export default function HelpPage({ page }) {
  return (
    <SupportLayout title={page.title} description={page.description} related={page.related}>
      <p className={styles.notice}>نسخه آزمایشی فروشگاه؛ شرایط اجرایی و حقوقی پیش از شروع فروش نهایی خواهند شد.</p>
      {page.sections.map(({ title, text }) => (
        <section key={title} className={styles.card}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </SupportLayout>
  );
}
