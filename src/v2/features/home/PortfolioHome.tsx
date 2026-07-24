import type { ReactNode } from "react";

import {
  getPublicHero,
  getPublicLabs,
  getPublicProjects,
  getPublicSections,
} from "@/cms/service";
import { ProjectCard } from "../projects/ProjectCard";
import { ProjectRevealGrid } from "../projects/ProjectRevealGrid";
import { CinematicCanvas } from "./CinematicCanvas";
import { HomeHeader } from "./HomeHeader";
import { LabCard } from "./LabCard";
import { OpeningCurtain } from "./OpeningCourtain";
import { SmoothScroll } from "./SmoothScroll";
import { StudioMotion } from "./StudioMotion";
import styles from "./Home.module.css";

function editorialParagraphs(value: string) {
  const explicitParagraphs = value
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (explicitParagraphs.length > 1 || value.length < 320) {
    return explicitParagraphs;
  }

  const sentences = value.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [value];
  const paragraphs: string[] = [];
  let paragraph = "";

  for (const sentence of sentences) {
    const next = `${paragraph} ${sentence.trim()}`.trim();
    if (paragraph && next.length > 240) {
      paragraphs.push(paragraph);
      paragraph = sentence.trim();
    } else {
      paragraph = next;
    }
  }

  if (paragraph) paragraphs.push(paragraph);
  return paragraphs;
}

export async function PortfolioHome() {
  const [publishedProjects, publishedLabs, hero, sections] = await Promise.all([
    getPublicProjects(),
    getPublicLabs(),
    getPublicHero(),
    getPublicSections(),
  ]);
  const aboutParagraphs = editorialParagraphs(sections.aboutBody);
  const orderedPrinciples = [...hero.principles].sort(
    (a, b) => a.order - b.order,
  );
  return (
    <div className={styles.site} data-site data-scene="hero">
      <StudioMotion />
      <SmoothScroll />
      <CinematicCanvas className={styles.cinematicCanvas} />
      <div className={styles.filmGrain} aria-hidden="true" />
      <OpeningCurtain />
      <div
        className={styles.sceneTransition}
        data-scene-transition
        aria-hidden="true"
      >
        <div className={styles.scenePlanes}>
          <i />
          <i />
          <i />
        </div>
        <p>
          <small data-scene-index>00 / 04</small>
          <span data-scene-label>Abertura</span>
        </p>
        <b>LANDELL / PRODUTOS DIGITAIS</b>
      </div>
      <HomeHeader availability={sections.availability} />
      <main>
        <section
          className={styles.hero}
          id="hero"
          data-section
          data-scene-title="Abertura / Identidade"
        >
          <div className={styles.heroStage}>
            <div className={styles.heroSky} aria-hidden="true" />

            <div className={styles.heroHorizon} aria-hidden="true">
              <i aria-hidden="true" />
            </div>

            <div className={styles.heroBillboard}>
              <div className={styles.heroBillboardLines} aria-hidden="true">
                {hero.marquee.lines.map((line, index) => {
                  const isReverse = index % 2 === 1;
                  const speed = hero.marquee.speeds[index] ?? 68;

                  return (
                    <div
                      className={styles.marquee}
                      data-reverse={isReverse ? "true" : undefined}
                      key={`${line}-${index}`}
                    >
                      <div style={{ animationDuration: `${speed}s` }}>
                        <span>{line}</span>
                        <span aria-hidden="true">{line}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={styles.heroBillboardMeta}>
                <small>{hero.role}</small>
                <a href="#projetos">
                  Ver projetos <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className={styles.identityChapter} data-identity>
              <div className={styles.identityMonogram} aria-hidden="true">
                LL
              </div>

              <div className={styles.identityCopy}>
                <small>IDENTIDADE / PRÓLOGO</small>
                <h2>
                  {hero.firstName} <em>{hero.lastName}</em>
                </h2>
                <p className={styles.identityRole}>{hero.role}</p>
                <p className={styles.identityManifesto}>{hero.manifesto}</p>
              </div>

              <ul className={styles.identityPrinciples} aria-label="Princípios">
                {orderedPrinciples.map((principle) => (
                  <li key={principle.id}>
                    <small>{principle.title}</small>
                    <span>{principle.description}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.identityActions}>
                <a
                  className={styles.heroCta}
                  href={hero.primaryCtaUrl}
                  data-magnetic
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <i aria-hidden="true">→</i>
                </a>
                <a
                  className={`${styles.heroCta} ${styles.heroCtaSecondary}`}
                  href={hero.secondaryCtaUrl}
                  data-magnetic
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <i aria-hidden="true">↘</i>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`${styles.chapter} ${styles.projects}`}
          id="projetos"
          data-section
          data-scene-title="Projetos em destaque"
        >
          <Chapter index="01" label="Projetos selecionados">
            Produtos construídos
            <br />
            de ponta a ponta.
          </Chapter>
          {publishedProjects.length ? (
            <ProjectRevealGrid>
              {publishedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </ProjectRevealGrid>
          ) : (
            <div className={styles.empty}>
              <h3>Projetos em preparação</h3>

              <p>Novos cases serão publicados em breve.</p>
            </div>
          )}
          <p className={styles.note} data-reveal>
            Não é decoração.
            <br />É evidência de pensamento.
          </p>
          <div className={styles.chapterEnd} data-reveal>
            <span>01</span>
            <i />
            <p>PRÓXIMO / LABORATÓRIO</p>
          </div>
        </section>

        <section
          className={`${styles.chapter} ${styles.lab}`}
          id="lab"
          data-section
          data-scene-title="Laboratório de inovações"
        >
          <Chapter index="02" label="Laboratório de ideias">
            Um lugar para ideias
            <br />
            <em>ainda em movimento.</em>
          </Chapter>
          {publishedLabs.length ? (
            <div className={styles.labEntries}>
              {publishedLabs.map((item) => (
                <LabCard item={item} key={item.slug} />
              ))}
            </div>
          ) : (
            <div className={styles.labGrid}>
              <p data-reveal>
                Protótipos
                <br />
                Estudos de movimento
                <br />
                Provas de conceito
                <br />
                Ferramentas internas
              </p>
              <div data-reveal>
                <small>LAB / STATUS</small>
                <h3>
                  Novos experimentos
                  <br />
                  estão em desenvolvimento.
                </h3>
                <small>Sempre em movimento ↗</small>
              </div>
            </div>
          )}
          <div className={styles.chapterEnd} data-reveal>
            <span>02</span>
            <i />
            <p>PRÓXIMO / POR TRÁS DO CÓDIGO</p>
          </div>
        </section>

        <section
          className={`${styles.chapter} ${styles.aboutSection}`}
          id="sobre"
          data-section
          data-scene-title="Por trás dos códigos"
        >
          <Chapter index="03" label={`${sections.aboutTitle} · Sobre`}>
            Amplitude na engenharia.
            <br />
            <em>Profundidade no frontend.</em>
          </Chapter>
          <div className={styles.about}>
            <p data-reveal>{aboutParagraphs[0] ?? sections.aboutBody}</p>
            <div className={styles.editorialText} data-reveal>
              {aboutParagraphs.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className={styles.principles}>
            {orderedPrinciples.map((principle, index) => (
              <article data-reveal key={principle.id}>
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {principle.title.toUpperCase()}
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
          <div className={styles.timeline} data-reveal>
            <p>
              A PRÁTICA
              <br />
              EM TRÊS MOVIMENTOS
            </p>
            <ol>
              <li>
                <span>Descobrir</span>
                <small>Questionar · Pesquisar · Definir</small>
              </li>
              <li>
                <span>Projetar</span>
                <small>Sistema · Protótipo · Validação</small>
              </li>
              <li>
                <span>Construir</span>
                <small>Desenvolver · Medir · Evoluir</small>
              </li>
            </ol>
          </div>
          <div className={styles.chapterEnd} data-reveal>
            <span>03</span>
            <i />
            <p>PRÓXIMO / CONTATO</p>
          </div>
        </section>

        <section
          className={`${styles.chapter} ${styles.contact}`}
          id="contato"
          data-section
          data-scene-title="Capítulo 04 / Contato"
        >
          <p className={styles.contactKicker}>
            04 / CONTATO · VAMOS TORNAR REAL
          </p>
          <h2 data-reveal>{sections.contactTitle}</h2>
          <a
            className={styles.cta}
            href={sections.whatsappUrl || `mailto:${sections.contactEmail}`}
            target={sections.whatsappUrl ? "_blank" : undefined}
            rel={sections.whatsappUrl ? "noopener noreferrer" : undefined}
            aria-label={
              sections.whatsappUrl
                ? "Iniciar uma conversa pelo WhatsApp"
                : "Iniciar uma conversa por e-mail"
            }
            data-whatsapp={sections.whatsappUrl ? "true" : undefined}
            data-magnetic
            data-reveal
          >
            <span className={styles.ctaLabel}>
              {sections.whatsappUrl && <WhatsAppIcon />}Iniciar uma conversa
            </span>
            <i>↗</i>
          </a>
          <a
            className={`${styles.cta} ${styles.resumeCta}`}
            href="/documents/Leonardo_Landell_CV_BigTech_ATS.pdf"
            download
            data-magnetic
            data-reveal
          >
            <span className={styles.ctaLabel}>Baixar currículo</span>
            <i aria-hidden="true">↓</i>
          </a>
          <footer className={styles.contactFooter} data-reveal>
            <p>
              {hero.firstName} {hero.lastName}
              <br />
              {hero.role}
              <br />
              São Paulo, Brasil
            </p>
            <div className={styles.contactLinks}>
              {sections.linkedinUrl && (
                <a
                  href={sections.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              )}
              {sections.githubUrl && (
                <a
                  href={sections.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              )}
              <a href={`mailto:${sections.contactEmail}`}>E-mail ↗</a>
              {sections.whatsappUrl && (
                <a
                  className={styles.whatsappLink}
                  href={sections.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp ↗
                </a>
              )}
            </div>
            <p>
              © 2026 Landell Studio
              <br />
              Feito com cuidado, sem modelos prontos.
            </p>
          </footer>
        </section>
      </main>
    </div>
  );
}

function Chapter({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <header className={styles.chapterHead}>
      <p>
        {index} / 04
        <br />
        <span>{label}</span>
      </p>
      <h2 data-reveal>{children}</h2>
      <i aria-hidden="true">↘</i>
    </header>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2.4 22l5.4-1.3A9.8 9.8 0 1 0 12 2Zm0 2a7.8 7.8 0 0 1 0 15.6 7.6 7.6 0 0 1-3.7-1l-.7-.4-2.3.6.6-2.2-.4-.7A7.8 7.8 0 0 1 12 4Zm-3 3.6c-.2 0-.5.1-.7.4-.3.3-1 1-.9 2.3.1 1.3 1 2.6 1.2 2.8.2.3 1.9 3 4.8 4.1 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.7-.4l-1.9-.9c-.3-.1-.6-.2-.8.2l-.8 1c-.2.3-.5.3-.8.1a6.4 6.4 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.7c-.1-.3 0-.5.1-.7l.6-.7c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.7l-.9-2.1c-.2-.6-.5-.6-.8-.6Z" />
    </svg>
  );
}
