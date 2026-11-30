import Link from "next/link";
import { profile } from "@/data/profile";
import { useI18n } from "@/contexts/i18n";
import styles from "./footer.module.scss";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {new Date().getFullYear()} {profile.name}. {t("home_footer_note")}</p>
        <div className={styles.links}>
          <Link href="/hobbie">{t("nav_hobbie")}</Link>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <Link href="/#home">{t("home_back_top")} ↑</Link>
        </div>
      </div>
    </footer>
  );
}
