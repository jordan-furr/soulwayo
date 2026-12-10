import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import schoggiImg from "../../../public/images/schoggi-matrix-order.webp";
import styles from "./Notices.module.css";

// Seasonal notices. Remove from the pages once the dates have passed
// (order deadline 14 Dec, holiday 17 Dec – 3 Jan).

export function OrderDeadlineNotice({ showCta = true }: { showCta?: boolean }) {
  const t = useTranslations("notices.order");
  return (
    <Reveal className={`${styles.card} ${styles.order}`}>
      <a href={schoggiImg.src} target="_blank" rel="noopener noreferrer" className={styles.orderImage}>
        <Image
          src={schoggiImg}
          alt={t("imageAlt")}
          className={styles.orderImg}
          sizes="(max-width: 520px) 80vw, 320px"
        />
      </a>
      <div>
        <div className={styles.eyebrow}>{t("eyebrow")}</div>
        <h2 className={styles.title}>{t("title")}</h2>
        <p className={styles.body}>{t("body")}</p>
        {showCta && (
          <Link href="/shop/order" className={styles.cta}>
            {t("cta")}
          </Link>
        )}
      </div>
    </Reveal>
  );
}

export function HolidayNotice() {
  const t = useTranslations("notices.holiday");
  return (
    <Reveal className={`${styles.card} ${styles.holiday}`}>
      <div className={styles.eyebrow}>{t("eyebrow")}</div>
      <h2 className={styles.title}>{t("title")}</h2>
      <p className={styles.body}>{t("body")}</p>
      <div className={styles.emergency}>
        <strong>{t("emergencyTitle")}</strong>
        <p>{t("emergency")}</p>
      </div>
    </Reveal>
  );
}

// Both side by side, for the home page.
export function SeasonalNotices() {
  return (
    <section className={styles.band}>
      <div className={styles.pair}>
        <OrderDeadlineNotice />
        <HolidayNotice />
      </div>
    </section>
  );
}

// Single notice in its own band (shop, contact).
export function NoticeBand({
  children,
  underNav = false,
}: {
  children: React.ReactNode;
  underNav?: boolean; // first section on the page: clear the fixed nav
}) {
  return (
    <section className={`${styles.band} ${underNav ? styles.underNav : ""}`}>
      <div className={styles.single}>{children}</div>
    </section>
  );
}
