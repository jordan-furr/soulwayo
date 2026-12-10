import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site";
import styles from "./Breathwork.module.css";

import weeklyEn from "../../../public/images/breathwork-weekly-en.webp";
import weeklyDe from "../../../public/images/breathwork-weekly-de.webp";
import pricesEn from "../../../public/images/breathwork-prices-en.webp";
import pricesDe from "../../../public/images/breathwork-prices-de.webp";

// No booking flow: people reach out by message or phone.
function ContactButtons({ label }: { label: string }) {
  return (
    <div className={styles.actions}>
      <Link href="/contact" className={styles.cta}>
        {label}
      </Link>
      <a
        href={`tel:${siteConfig.contactPhone.replace(/\s+/g, "")}`}
        className={styles.ctaGhost}
      >
        {siteConfig.contactPhone}
      </a>
    </div>
  );
}

export function BreathworkHero() {
  const t = useTranslations("breathwork.hero");
  const locale = useLocale();
  const facts = t.raw("facts") as string[];

  return (
    <header className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.heroText}>
          <Reveal className={styles.eyebrow}>{t("eyebrow")}</Reveal>
          <Reveal as="h1" className={styles.headline}>
            {t("headline")}
          </Reveal>
          <Reveal as="p" delay={0.08} className={styles.lead}>
            {t("tagline")}
          </Reveal>
          <Reveal as="p" delay={0.12} className={styles.with}>
            {t("with")} ♡
          </Reveal>
          <Reveal as="ul" delay={0.16} className={styles.facts}>
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </Reveal>
          <Reveal as="p" delay={0.18} className={styles.recommend}>
            {t("recommend")}
          </Reveal>
          <Reveal delay={0.2}>
            <ContactButtons label={t("cta")} />
          </Reveal>
        </div>
        <Reveal delay={0.1} className={styles.heroImage}>
          <Image
            src={locale === "de" ? weeklyDe : weeklyEn}
            alt={t("imageAlt")}
            className={styles.img}
            priority
            sizes="(max-width: 900px) 92vw, 520px"
          />
        </Reveal>
      </div>
    </header>
  );
}

export function BreathworkIntro() {
  const t = useTranslations("breathwork.intro");
  const tb = useTranslations("breathwork.benefits");
  const body = t.raw("body") as string[];
  const why = t.raw("why") as string[];
  const benefits = tb.raw("items") as string[];

  return (
    <section className={`${styles.band} ${styles.paper}`}>
      <div className={styles.split}>
        <div>
          <Reveal className={styles.sectionEyebrow}>{t("eyebrow")}</Reveal>
          <Reveal as="h2" className={styles.sectionTitle}>
            {t("title")}
          </Reveal>
          <Reveal>
            {body.map((p, i) => (
              <p key={i} className={styles.body}>{p}</p>
            ))}
          </Reveal>
          <Reveal as="h3" className={styles.listTitle}>
            {t("whyTitle")}
          </Reveal>
          <Reveal>
            {why.map((p, i) => (
              <p key={i} className={styles.body}>{p}</p>
            ))}
          </Reveal>
        </div>

        <Reveal className={styles.benefits}>
          <h3 className={styles.benefitsTitle}>{tb("title")}</h3>
          <ul className={styles.benefitList}>
            {benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

type NervousState = { name: string; tag: string; words: string[] };

// Mirrors the "nervous system states" flyer: outermost (dysregulated) to centre (regulated).
export function BreathworkNervousSystem() {
  const t = useTranslations("breathwork.nervous");
  const states = t.raw("states") as NervousState[];
  const helps = t.raw("helps") as string[];
  const pillars = t.raw("pillars") as string[];

  return (
    <section className={`${styles.band} ${styles.glow}`}>
      <div className={styles.wide}>
        <Reveal as="header" className={styles.centerHeader}>
          <div className={styles.sectionEyebrow}>{t("eyebrow")}</div>
          <h2 className={styles.sectionTitle}>{t("title")}</h2>
          <p className={styles.sectionSubtitle}>{t("subtitle")}</p>
        </Reveal>

        <div className={styles.nervousGrid}>
          <ol className={styles.states}>
            {states.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 0.06} className={`${styles.state} ${styles[`state${i}`]}`}>
                <div className={styles.stateHead}>
                  <h3 className={styles.stateName}>{s.name}</h3>
                  <span className={styles.stateTag}>{s.tag}</span>
                </div>
                <p className={styles.stateWords}>{s.words.join(" · ")}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className={styles.helps}>
            <h3 className={styles.helpsTitle}>{t("helpsTitle")}</h3>
            <ul className={styles.benefitList}>
              {helps.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal as="p" className={styles.summary}>
          {t("summary")}
        </Reveal>
        <Reveal as="ul" className={styles.pillars}>
          {pillars.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

type Way = { title: string; subtitle: string; body: string[] };

export function BreathworkWays() {
  const t = useTranslations("breathwork.ways");
  const ways = t.raw("items") as Way[];

  return (
    <section className={`${styles.band} ${styles.sand}`}>
      <div className={styles.wide}>
        <Reveal as="header" className={styles.centerHeader}>
          <div className={styles.sectionEyebrow}>{t("eyebrow")}</div>
          <h2 className={styles.sectionTitle}>{t("title")}</h2>
        </Reveal>
        <div className={styles.cards}>
          {ways.map((w, i) => (
            <Reveal as="article" key={w.title} delay={i * 0.06} className={styles.card}>
              <h3 className={styles.cardTitle}>{w.title}</h3>
              <p className={styles.cardSubtitle}>{w.subtitle}</p>
              {w.body.map((p, j) => (
                <p key={j} className={styles.cardText}>{p}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

type Option = { name: string; note: string; price: string };
type Extra = { name: string; note: string };

export function BreathworkPrices() {
  const t = useTranslations("breathwork.prices");
  const tc = useTranslations("breathwork.closing");
  const locale = useLocale();
  const options = t.raw("options") as Option[];
  const extras = t.raw("extras") as Extra[];

  return (
    <section id="prices" className={`${styles.band} ${styles.dusk}`}>
      <div className={styles.split}>
        <Reveal className={styles.figure}>
          <Image
            src={locale === "de" ? pricesDe : pricesEn}
            alt={t("imageAlt")}
            className={styles.img}
            sizes="(max-width: 900px) 92vw, 520px"
          />
        </Reveal>
        <div>
          <Reveal className={styles.sectionEyebrow}>{t("eyebrow")}</Reveal>
          <Reveal as="h2" className={styles.sectionTitle}>
            {t("title")}
          </Reveal>
          <Reveal as="ul" className={styles.options}>
            {options.map((o) => (
              <li key={o.name} className={styles.option}>
                <div>
                  <div className={styles.optionName}>{o.name}</div>
                  {o.note && <div className={styles.optionNote}>{o.note}</div>}
                </div>
                <div className={styles.optionPrice}>{o.price}</div>
              </li>
            ))}
          </Reveal>
          <Reveal as="ul" className={styles.extras}>
            {extras.map((e) => (
              <li key={e.name} className={styles.extra}>
                <span className={styles.extraName}>{e.name}</span>
                <span className={styles.extraNote}>{e.note}</span>
              </li>
            ))}
          </Reveal>
          <Reveal as="p" className={styles.bookable}>
            {t("bookable")}
          </Reveal>
          <Reveal>
            <ContactButtons label={tc("cta")} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function BreathworkGift() {
  const t = useTranslations("breathwork.gift");
  const to = useTranslations("breathwork.online");
  const body = t.raw("body") as string[];

  return (
    <section className={`${styles.band} ${styles.sage}`}>
      <div className={styles.twoCol}>
        <Reveal className={styles.panel}>
          <div className={styles.sectionEyebrow}>{t("eyebrow")}</div>
          <h2 className={styles.panelTitle}>{t("title")}</h2>
          {body.map((p, i) => (
            <p key={i} className={styles.body}>{p}</p>
          ))}
          <p className={styles.quote}>{t("quote")}</p>
        </Reveal>
        <Reveal delay={0.08} className={styles.panel}>
          <div className={styles.sectionEyebrow}>{to("eyebrow")}</div>
          <h2 className={styles.panelTitle}>{to("title")}</h2>
          <p className={styles.body}>{to("body")}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function BreathworkClosing() {
  const t = useTranslations("breathwork.closing");

  return (
    <section className={styles.strip}>
      <Reveal className={styles.stripInner}>
        <p className={styles.stripQuote}>{t("quote")}</p>
        <p className={styles.stripBody}>{t("body")}</p>
        <ContactButtons label={t("cta")} />
        <p className={styles.motto}>{t("motto")}</p>
        <p className={styles.signoff}>{t("signoff")}</p>
      </Reveal>
    </section>
  );
}
