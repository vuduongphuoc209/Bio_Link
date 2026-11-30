import classNames from "classnames/bind";
import styles from "./project.module.scss";
import { ProjectItem } from "@/types/project";
import { useI18n } from "@/contexts/i18n";

const cx = classNames.bind(styles);

interface Props {
  project: ProjectItem;
}

export default function ProjectCard({ project }: Props) {
  const { t } = useI18n();

  return (
    <article className={cx("card")}>
      <div className={cx("preview")} aria-hidden="true">
        <span className={cx("previewTop")} />
        <span className={cx("previewLine", "wide")} />
        <span className={cx("previewLine")} />
        <span className={cx("previewPill")}>{project.tools[0]}</span>
      </div>

      <div className={cx("content")}>
        <h3>{project.title}</h3>
        <p className={cx("description")}>{t(project.descriptionKey)}</p>

        <ul className={cx("tools")} aria-label={t("home_tech_stack")}>
          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>

        <div className={cx("links")}>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              {t("home_live_demo")} <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.source && (
            <a href={project.source} target="_blank" rel="noopener noreferrer">
              {t("home_source_code")} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
