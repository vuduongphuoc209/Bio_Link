import { useState } from "react";
import Image from "next/image";
import classNames from "classnames/bind";
import styles from "@/styles/Home.module.scss";
import { useI18n } from "@/contexts/i18n";
import { profile, skillGroups } from "@/data/profile";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projectCard/projectCard";
import ContactForm from "@/components/contactForm/contactForm";

const cx = classNames.bind(styles);

export default function Home() {
  const { t } = useI18n();
  const [utilityStatus, setUtilityStatus] = useState("");
  const [qrImage, setQrImage] = useState("");
  const [qrError, setQrError] = useState("");

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setUtilityStatus(t("home_copied"));
    } catch {
      setUtilityStatus(t("home_copy_error"));
    }
  };

  const copyProfileUrl = () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    void copyText(url);
  };

  const shareProfile = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: profile.name, url });
        setUtilityStatus(t("home_shared"));
      } else {
        await copyText(url);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setUtilityStatus(t("home_share_error"));
    }
  };

  const generateQr = async () => {
    setQrError("");
    try {
      const { default: QRCode } = await import("qrcode");
      const url = `${window.location.origin}${window.location.pathname}`;
      setQrImage(await QRCode.toDataURL(url, {
        width: 240,
        margin: 1,
        color: { dark: "#171717", light: "#ffffff" },
      }));
    } catch {
      setQrError(t("home_qr_error"));
    }
  };

  return (
    <div className={cx("page")}>
      <section id="home" className={cx("hero", "section")}>
        <div className={cx("container", "heroGrid")}>
          <div className={cx("heroCopy")}>
            <p className={cx("eyebrow")}><span />{t("home_eyebrow")}</p>
            <h1>{profile.name}</h1>
            <p className={cx("role")}>{t("home_role")}</p>
            <p className={cx("intro")}>{t("home_intro")}</p>
            <div className={cx("heroLinks")}>
              <a className={cx("button", "primaryButton")} href="#projects">{t("home_view_projects")}</a>
              <a className={cx("button", "secondaryButton")} href="#contact">{t("home_contact_me")}</a>
            </div>
            <div className={cx("utilities")}>
              <button type="button" onClick={() => void copyText(profile.email)}>{t("home_copy_email")}</button>
              <button type="button" onClick={copyProfileUrl}>{t("home_copy_url")}</button>
              <button type="button" onClick={() => void shareProfile()}>{t("home_share")}</button>
              <button type="button" onClick={() => void generateQr()}>{t("home_show_qr")}</button>
            </div>
            <p className={cx("utilityStatus")} role="status" aria-live="polite">{utilityStatus}</p>
          </div>

          <div className={cx("portraitWrap")}>
            <div className={cx("portraitFrame")}>
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={320}
                height={320}
                priority
                className={cx("portrait")}
              />
            </div>
            <span className={cx("portraitCaption")}>{t("home_profile_caption")}</span>
          </div>
        </div>
      </section>

      <section id="about" className={cx("section", "altSection")}>
        <div className={cx("container")}>
          <div className={cx("sectionHeading")}>
            <p className={cx("eyebrow")}>01 / {t("nav_about")}</p>
            <h2>{t("home_about_heading")}</h2>
            <p>{t("home_about_subheading")}</p>
          </div>
          <div className={cx("aboutGrid")}>
            <div className={cx("aboutCopy")}>
              <p>{t("home_intro")}</p>
              <p>{t("home_interests")}: React, Next.js, TypeScript, Node.js.</p>
            </div>
            <dl className={cx("educationCard")}>
              <div>
                <dt>{t("home_university")}</dt>
                <dd>{t(profile.universityKey)}</dd>
              </div>
              <div>
                <dt>{t("home_major")}</dt>
                <dd>{t(profile.majorKey)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="skills" className={cx("section")}>
        <div className={cx("container")}>
          <div className={cx("sectionHeading")}>
            <p className={cx("eyebrow")}>02 / {t("nav_skills")}</p>
            <h2>{t("home_skills_heading")}</h2>
            <p>{t("home_skills_subheading")}</p>
          </div>
          <div className={cx("skillGrid")}>
            {skillGroups.map((group) => (
              <article className={cx("skillCard")} key={group.labelKey}>
                <h3>{t(group.labelKey)}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className={cx("section", "altSection")}>
        <div className={cx("container")}>
          <div className={cx("sectionHeading")}>
            <p className={cx("eyebrow")}>03 / {t("nav_project")}</p>
            <h2>{t("home_projects_heading")}</h2>
            <p>{t("home_projects_subheading")}</p>
          </div>
          <div className={cx("projectGrid")}>
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>

      <section id="experience" className={cx("section")}>
        <div className={cx("container")}>
          <div className={cx("sectionHeading")}>
            <p className={cx("eyebrow")}>04 / {t("nav_experience")}</p>
            <h2>{t("home_experience_heading")}</h2>
            <p>{t("home_experience_subheading")}</p>
          </div>
          <div className={cx("timeline")}>
            <article className={cx("timelineItem")}>
              <span className={cx("timelineDot")} aria-hidden="true" />
              <div>
                <h3>{t("home_education")}</h3>
                <p>{t(profile.majorKey)} · {t(profile.universityKey)}</p>
              </div>
            </article>
            <p className={cx("timelineNote")}>{t("home_no_experience")}</p>
          </div>
        </div>
      </section>

      <section id="contact" className={cx("section", "altSection")}>
        <div className={cx("container")}>
          <div className={cx("sectionHeading")}>
            <p className={cx("eyebrow")}>05 / {t("nav_contact")}</p>
            <h2>{t("home_contact_heading")}</h2>
            <p>{t("home_contact_subheading")}</p>
          </div>
          <div className={cx("contactGrid")}>
            <div className={cx("contactDetails")}>
              <div>
                <h3>{t("home_email_label")}</h3>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <div>
                <h3>{t("home_phone_label")}</h3>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {qrError && <p className={cx("qrError")} role="alert">{qrError}</p>}
      {qrImage && (
        <div className={cx("qrOverlay")} onClick={() => setQrImage("")}>
          <div
            className={cx("qrDialog")}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className={cx("qrClose")} onClick={() => setQrImage("")} aria-label={t("home_close")}>×</button>
            <h2 id="qr-title">{t("home_qr_title")}</h2>
            <Image src={qrImage} alt={t("home_qr_title")} width={240} height={240} unoptimized />
          </div>
        </div>
      )}
    </div>
  );
}
