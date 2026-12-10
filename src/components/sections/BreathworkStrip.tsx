import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/Reveal";
import styles from "./BreathworkStrip.module.css";
import weeklyEn from "../../../public/images/breathwork-weekly-en.webp";
import weeklyDe from "../../../public/images/breathwork-weekly-de.webp";

export default function BreathworkStrip() {
  const t = useTranslations("home.breathworkStrip");
  const locale = useLocale();

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Reveal delay={0.08} className={styles.text}>
          <div className={styles.eyebrow}>{t("eyebrow")}</div>
          <h2 className={styles.title}>{t("title")}</h2>
          <p className={styles.body}>{t("body")}</p>
          <p className={styles.details}>{t("details")}</p>
          <Link href="/breathwork" className={styles.cta}>
            {t("cta")}
          </Link>
        </Reveal>
        <Reveal className={styles.imageWrap}>
          <Image
            src={locale === "de" ? weeklyDe : weeklyEn}
            alt={t("imageAlt")}
            className={styles.image}
            sizes="(max-width: 900px) 90vw, 520px"
          />
        </Reveal>
      </div>
    </section>
  );
}
