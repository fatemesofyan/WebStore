import { FiMail, FiPhone } from "react-icons/fi";
import { ROUTES } from "@/config/routes";
import SupportLayout from "./SupportLayout";
import styles from "./Support.module.css";

const icons = { email: FiMail, phone: FiPhone };

export default function ContactPage({ channels }) {
  return (
    <SupportLayout title="تماس با ممورا" description="راه‌های ارتباطی و راهنمای پیگیری پرسش‌های شما." related={[ROUTES.ACCOUNT_ORDERS, ROUTES.HELP.SHIPPING, ROUTES.HELP.RETURNS, ROUTES.ABOUT]}>
      <section className={styles.card}>
        <h2>راه‌های ارتباطی</h2>
        {channels.length ? (
          <div className={styles.contactGrid}>
            {channels.map(({ kind, label, value, href }) => {
              const Icon = icons[kind];
              return <a key={kind} href={href} className={styles.channel}><Icon size={22} aria-hidden="true" /><span>{label}<b dir="ltr">{value}</b></span></a>;
            })}
          </div>
        ) : <p className={styles.notice}>شماره تماس و ایمیل رسمی ممورا هنوز ثبت نشده‌اند. تا زمان تکمیل راه‌های ارتباطی می‌توانید راهنماهای خرید را مطالعه کنید.</p>}
      </section>
      <section className={styles.card}>
        <h2>پیش از تماس</h2>
        <p>برای پرسش درباره یک محصول، نام و حجم آن را آماده کنید. برای پیگیری سفارش، شماره سفارش و شرح موضوع را در اختیار داشته باشید. اطلاعات حساس بانکی و رمز عبور را ارسال نکنید.</p>
      </section>
    </SupportLayout>
  );
}
