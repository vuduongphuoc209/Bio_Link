import { FormEvent, useState } from "react";
import { useI18n } from "@/contexts/i18n";
import styles from "./contactForm.module.scss";

type ContactFields = "name" | "email" | "subject" | "message";
type ContactFormValues = Record<ContactFields, string>;

const initialForm: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const labels: Record<ContactFields, string> = {
  name: "home_name_label",
  email: "home_email_label",
  subject: "home_subject_label",
  message: "home_message_label",
};

export default function ContactForm() {
  const { t } = useI18n();
  const [form, setForm] = useState<ContactFormValues>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<ContactFields, string>>>({});
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");

    const nextErrors: Partial<Record<ContactFields, string>> = {};
    for (const field of Object.keys(labels) as ContactFields[]) {
      if (!form[field].trim()) {
        nextErrors[field] = t("home_required", { field: t(labels[field]) });
      } else if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        nextErrors.email = t("home_invalid_email");
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(
      `${t("home_name_label")}: ${form.name}\n${t("home_email_label")}: ${form.email}\n\n${form.message}`
    );
    setStatus(t("home_mailto_opening"));
    window.location.href = `mailto:phuocvu@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (field: ContactFields, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {(["name", "email", "subject"] as const).map((field) => (
        <div className={styles.field} key={field}>
          <label htmlFor={`contact-${field}`}>{t(labels[field])}</label>
          <input
            id={`contact-${field}`}
            name={field}
            type={field === "email" ? "email" : "text"}
            autoComplete={field === "email" ? "email" : field === "name" ? "name" : undefined}
            value={form[field]}
            onChange={(event) => handleChange(field, event.target.value)}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={errors[field] ? `contact-${field}-error` : undefined}
          />
          {errors[field] && <span id={`contact-${field}-error`} className={styles.error}>{errors[field]}</span>}
        </div>
      ))}

      <div className={styles.field}>
        <label htmlFor="contact-message">{t(labels.message)}</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(event) => handleChange("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message && <span id="contact-message-error" className={styles.error}>{errors.message}</span>}
      </div>

      <button className={styles.submitButton} type="submit">{t("home_send_email")}</button>
      <p className={styles.notice}>{t("home_mailto_notice")}</p>
      <p className={styles.status} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
