import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../content/types";
import { Reveal } from "../../components/Reveal";
import styles from "./CaseStudy.module.css";

export function CaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject?: Project;
}) {
  return (
    <main className={styles.case}>
      <header className={styles.header}>
        <Link className={styles.back} href="/#projetos">
          ← Todos os projetos
        </Link>
        <div>
          <div className={styles.meta}>
            <span>{project.category}</span>
            <span>{project.year}</span>
            <span>{project.technologies.join(" · ")}</span>
          </div>
          <h1>{project.title}</h1>
          <p className={styles.summary}>{project.summary}</p>
        </div>
      </header>
      {project.caseStudy.map((section, index) => (
        <section id={section.id} className={styles.block} key={section.id}>
          <small>
            {String(index + 1).padStart(2, "0")} / {section.eyebrow}
          </small>
          <Reveal className={styles.content}>
            <h2>{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.media?.length ? (
              <div className={styles.gallery}>
                {section.media.map((media, itemIndex) => (
                  <figure
                    key={`${media.thumbnail ?? media.previewVideo}-${itemIndex}`}
                  >
                    {media.thumbnail && (
                      <Image
                        src={media.thumbnail}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    )}
                    {media.previewVideo && (
                      <video
                        src={media.previewVideo}
                        controls
                        preload="metadata"
                        playsInline
                      />
                    )}
                  </figure>
                ))}
              </div>
            ) : null}
          </Reveal>
        </section>
      ))}
      <footer className={styles.next}>
        <small>Próximo projeto</small>
        <Link
          href={nextProject ? `/projects/${nextProject.slug}` : "/#projetos"}
        >
          {nextProject?.title ?? "Voltar ao índice"} →
        </Link>
      </footer>
    </main>
  );
}
