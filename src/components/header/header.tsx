import { useState } from "react";
import classNames from "classnames/bind";
import styles from "./header.module.scss";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTheme } from "@/contexts/theme";
import { useI18n } from "@/contexts/i18n";

const cx = classNames.bind(styles);

const navigation = [
  { id: "home", key: "nav_home" },
  { id: "about", key: "nav_about" },
  { id: "skills", key: "nav_skills" },
  { id: "projects", key: "nav_project" },
  { id: "experience", key: "nav_experience" },
  { id: "contact", key: "nav_contact" },
] as const;

export default function Header() {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const { language, setLanguage, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = router.pathname === "/" ? router.asPath.split("#")[1] ?? "home" : "";

  return (
    <header className={cx("header")}>
      <div className={cx("inner")}>
        <Link href="/#home" className={cx("logo")} aria-label="Vu Duong Phuoc, home">
          <span className={cx("logoMark")} aria-hidden="true">V</span>
          <span>Vu Duong Phuoc</span>
        </Link>

        <nav id="primary-navigation" className={cx("nav", { open: menuOpen })} aria-label={t("nav_label")}>
          {navigation.map(({ id, key }) => (
            <Link
              key={id}
              href={`/#${id}`}
              className={cx("navLink", { active: activeSection === id })}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className={cx("actions")}>
          <button
            type="button"
            className={cx("utilityButton")}
            onClick={toggleTheme}
            aria-label={t("header_theme_toggle")}
            title={t("header_theme_toggle")}
          >
            ◐
          </button>
          <button
            type="button"
            className={cx("utilityButton", "languageButton")}
            onClick={() => setLanguage(language === "vi" ? "en" : "vi")}
            aria-label={language === "vi" ? "Switch language to English" : "Chuyển ngôn ngữ sang tiếng Việt"}
          >
            {language.toUpperCase()}
          </button>
          <button
            type="button"
            className={cx("menuButton", { expanded: menuOpen })}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t("header_menu_close") : t("header_menu_open")}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
