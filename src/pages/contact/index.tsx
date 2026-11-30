import ContactForm from "@/components/contactForm/contactForm";
import { profile } from "@/data/profile";
import { useI18n } from "@/contexts/i18n";
import styles from "@/styles/Contact.module.scss";

export default function Contact() {
  const { t } = useI18n();

  return (
    <section className={styles.wrapper}>
      <header className={styles.heading}>
        <p>{t("nav_contact")}</p>
        <h1>{t("contact_title")}</h1>
      </header>
      <div className={styles.content}>
        <aside className={styles.details}>
          <div>
            <h2>{t("home_email_label")}</h2>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div>
            <h2>{t("home_phone_label")}</h2>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </div>
        </aside>
        <ContactForm />
      </div>
    </section>
  );
}
