import { useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";
import styles from "./Notices.module.css";

// Seasonal notices. Remove from the pages once the dates have passed
// (holiday 17 Dec – 3 Jan).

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

// Holiday notice in its own band, for the home page.
export function SeasonalNotices() {
  return (
    <NoticeBand>
      <HolidayNotice />
    </NoticeBand>
  );
}

// Single notice in its own band (home, contact).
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
