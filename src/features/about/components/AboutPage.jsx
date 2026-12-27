import Image from "next/image";
import Link from "next/link";
import { FiArrowDown, FiArrowLeft, FiBookOpen, FiCompass, FiHeart } from "react-icons/fi";
import Button from "@/components/ui/Button/Button";
import { ROUTES } from "@/config/routes";
import { aboutSections, aboutValues } from "../data/aboutContent";
import styles from "./About.module.css";

const valueIcons = { clarity: FiBookOpen, personal: FiHeart, simplicity: FiCompass };

const discoverySteps = [
  { title: "رایحه‌ها را بشناسید", text: "با خانواده‌های بویایی و نت‌های عطر آشنا شوید.", href: ROUTES.BLOG, action: "مجله ممورا" },
  { title: "گزینه‌های خود را پیدا کنید", text: "مجموعه محصولات را متناسب با سلیقه و موقعیت استفاده مرور کنید.", href: ROUTES.PRODUCTS, action: "مشاهده عطرها" },
  { title: "علاقه‌مندی‌ها را مقایسه کنید", text: "عطرهای مورد علاقه‌تان را کنار هم داشته باشید تا با فرصت بیشتری انتخاب کنید.", href: ROUTES.FAVORITES, action: "علاقه‌مندی‌ها" },
];

function AboutHero() {
  return (
    <section className={styles.hero} aria-labelledby="about-title">
      <div className={styles.heroImage}>
        <Image
          src="/images/55555.png"
          alt="دو بطری عطر در چیدمان گرم و مینیمال ممورا"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 767px) 100vw, (max-width: 1200px) 45vw, 520px"
          className={styles.cover}
        />
      </div>
      <div className={styles.heroCopy}>
        <h1 id="about-title">درباره ممورا</h1>
        <p className={styles.tagline}>هر رایحه، روایت یک خاطره.</p>
        <p className={styles.intro}>
          ممورا فروشگاه اینترنتی عطر و ادکلن با نگاهی متفاوت به انتخاب رایحه است.
          برای ما، عطر تنها یک محصول نیست؛ بخشی از احساس، خاطره و هویت هر فرد است.
          می‌خواهیم کشف رایحه‌ای که با شما هماهنگ است، تجربه‌ای آگاهانه و لذت‌بخش باشد.
        </p>
        <div className={styles.actions}>
          <Button as="a" href="#story">داستان ممورا <FiArrowDown size={16} aria-hidden="true" /></Button>
          <Button as={Link} variant="outline" href={ROUTES.PRODUCTS}>مشاهده محصولات</Button>
        </div>
      </div>
    </section>
  );
}

function AboutNavigation() {
  return (
    <nav className={styles.navigation} aria-label="فهرست بخش‌های درباره ممورا">
      <span className={styles.navigationLabel}>در این صفحه</span>
      <ul>
        {aboutSections.map(({ id, label }) => (
          <li key={id}><a href={`#${id}`}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

function AboutSection({ id, title, children, className = "" }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${styles.section} ${className}`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function AboutValues() {
  return (
    <AboutSection id="values" title="آنچه برای ما اهمیت دارد">
      <div className={styles.valuesGrid}>
        {aboutValues.map(({ key, title, text }) => {
          const Icon = valueIcons[key];
          return (
            <div className={styles.valueCard} key={key}>
              <span className={styles.valueIcon}><Icon size={22} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          );
        })}
      </div>
    </AboutSection>
  );
}

function DiscoverySteps() {
  return (
    <AboutSection id="experience" title="از شناخت تا انتخاب رایحه">
      <ol className={styles.steps}>
        {discoverySteps.map(({ title, text, href, action }, index) => (
          <li key={href} className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">{(index + 1).toLocaleString("fa-IR")}</span>
            <div className={styles.stepCopy}><h3>{title}</h3><p>{text}</p></div>
            <Link href={href} className={styles.textLink}>{action}<FiArrowLeft size={16} aria-hidden="true" /></Link>
          </li>
        ))}
      </ol>
    </AboutSection>
  );
}

export default function AboutPage() {
  return (
    <div className={styles.page} data-about-page>
      <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
        <Link href={ROUTES.HOME}>خانه</Link><span aria-hidden="true">/</span><span aria-current="page">درباره ما</span>
      </nav>
      <AboutHero />
      <AboutNavigation />
      <div className={styles.content}>
        <div className={styles.pair}>
          <AboutSection id="story" title="داستان و نگاه ممورا">
            <p>بعضی رایحه‌ها ما را به لحظه‌ای خاص برمی‌گردانند و بعضی دیگر آغاز خاطره‌ای تازه‌اند. این ارتباط میان رایحه و خاطره الهام‌بخش هویت ممورا است.</p>
            <p>می‌خواهیم دنیای عطر، از شناخت نت‌های بویایی تا انتخاب هدیه، برای همه قابل درک‌تر باشد.</p>
          </AboutSection>
          <AboutSection id="purpose" title="چرا ممورا؟" className={styles.accentSection}>
            <p>پرسش ما این است: چگونه می‌توان انتخاب عطر را شخصی‌تر، ساده‌تر و آگاهانه‌تر کرد؟</p>
            <p>نگاه ممورا بر شناخت رایحه، اطلاعات قابل فهم و احترام به سلیقه شما استوار است؛ نه صرفاً انتخاب بر اساس نام یا ظاهر یک عطر.</p>
          </AboutSection>
        </div>
        <AboutValues />
        <DiscoverySteps />
        <div className={styles.pair}>
          <AboutSection id="identity" title="هویت ممورا">
            <p>در نگاه ما، رایحه می‌تواند یادآور آدم‌ها، مکان‌ها و لحظه‌های مهم زندگی باشد. هویت ممورا از همین پیوند میان عطر و خاطره الهام می‌گیرد.</p>
            <p>انتخاب رایحه‌ای که دوست دارید، فرصتی برای بیان بخشی از شخصیت شماست.</p>
          </AboutSection>
          <AboutSection id="vision" title="چشم‌انداز ما">
            <p>هدف ما این است که ممورا به فضایی برای کشف، یادگیری و انتخاب آگاهانه عطر تبدیل شود.</p>
            <p>می‌خواهیم با توسعه مجموعه رایحه‌ها و راهنماهای کاربردی، تجربه انتخاب عطر را به سلیقه و نیاز افراد نزدیک‌تر کنیم.</p>
          </AboutSection>
        </div>
        <section className={styles.closing} aria-labelledby="closing-title">
          <div>
            <h2 id="closing-title">رایحه‌ای برای لحظه‌های شما</h2>
            <p>عطر دلخواهتان را کشف کنید؛ یا از مجله ممورا شروع کنید.</p>
          </div>
          <div className={styles.actions}>
            <Button as={Link} href={ROUTES.PRODUCTS}>مشاهده محصولات <FiArrowLeft size={17} aria-hidden="true" /></Button>
            <Button as={Link} variant="outline" href={ROUTES.BLOG}>مجله ممورا</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
