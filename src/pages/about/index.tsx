import { profile, skillGroups } from "@/data/profile";
import { useI18n } from "@/contexts/i18n";
import styles from "@/styles/About.module.scss";

export default function About() {
  const { t } = useI18n();

  return (
    <section className={styles.about}>
      <header className={styles.heading}>
        <p>{t("nav_about")}</p>
        <h1>{t("about_title")}</h1>
        <span>{t("about_subtitle")}</span>
      </header>

      <div className={styles.grid}>
        <article className={styles.card}>
          <h2>{t("about_sectionTitle1")}</h2>
          <dl>
            <div>
              <dt>{t("home_university")}</dt>
              <dd>{t(profile.universityKey)}</dd>
            </div>
            <div>
              <dt>{t("home_major")}</dt>
              <dd>{t(profile.majorKey)}</dd>
            </div>
          </dl>
        </article>

        <article className={styles.card}>
          <h2>{t("about_sectionTitle2")}</h2>
          {skillGroups.map((group) => (
            <div className={styles.skillGroup} key={group.labelKey}>
              <h3>{t(group.labelKey)}</h3>
              <ul>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
