import classNames from "classnames/bind";
import styles from "@/styles/Project.module.scss";
import ProjectCard from "@/components/projectCard/projectCard";
import { projects } from "@/data/projects";
import { useI18n } from "@/contexts/i18n";

const cx = classNames.bind(styles);

export default function Project() {
  const { t } = useI18n();

  return (
    <section className={cx("projectPage")}>
      <header className={cx("heading")}>
        <p>{t("nav_project")}</p>
        <h1>{t("project_title")}</h1>
      </header>
      <div className={cx("grid")}>
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
