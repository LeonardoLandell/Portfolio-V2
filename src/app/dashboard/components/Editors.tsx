import Link from "next/link";
import type {
  CmsCase,
  CmsHero,
  CmsLab,
  CmsProject,
  CmsSections,
} from "@/cms/types";
import {
  saveCase,
  saveHero,
  saveLab,
  saveProject,
  saveSections,
} from "../actions";
import { StudioList } from "./StudioList";
import { AutoSave } from "./AutoSave";
import { MediaUpload } from "./MediaUpload";
import styles from "../Dashboard.module.css";

type FieldProps = {
  label: string;
  name: string;
  value?: string | number;
  type?: string;
  wide?: boolean;
  required?: boolean;
  area?: boolean;
  accept?: string;
  hint?: string;
};
function Field({
  label,
  name,
  value = "",
  type = "text",
  wide,
  required,
  area,
  accept,
  hint,
}: FieldProps) {
  return (
    <label className={`${styles.field} ${wide ? styles.wide : ""}`}>
      <span>{label}</span>
      {area ? (
        <textarea name={name} defaultValue={value} required={required} />
      ) : (
        <input
          name={name}
          type={type}
          defaultValue={value}
          required={required}
          accept={accept}
        />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}
function ProjectCategory({ value }: { value: string }) {
  return (
    <label className={styles.field}>
      <span>Categoria</span>
      <select
        name="category"
        defaultValue={value.toLowerCase() === "lab" ? "lab" : "project"}
      >
        <option value="project">Projeto</option>
        <option value="lab">Laboratório</option>
      </select>
    </label>
  );
}
function Header({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className={styles.toolbar}>
      <div>
        <small>{eyebrow}</small>
        <h1>{title}</h1>
      </div>
      {action}
    </div>
  );
}
function FormActions({ cancel }: { cancel: string }) {
  return (
    <div className={styles.actions}>
      <button className={styles.submit}>Salvar alterações</button>
      <Link href={cancel}>Cancelar</Link>
      <small className={styles.saveHint}>
        <AutoSave />
      </small>
    </div>
  );
}

export function HeroEditor({ hero }: { hero: CmsHero }) {
  return (
    <main className={styles.main}>
      <Header
        eyebrow="IDENTIDADE PÚBLICA"
        title="Hero"
        action={
          <Link className={styles.preview} href="/" target="_blank">
            Abrir preview ↗
          </Link>
        }
      />
      <form className={styles.editor} action={saveHero}>
        <section>
          <h2>Identidade</h2>
          <div className={styles.fields}>
            <Field
              label="Nome"
              name="firstName"
              value={hero.firstName}
              required
            />
            <Field
              label="Sobrenome"
              name="lastName"
              value={hero.lastName}
              required
            />
            <Field label="Cargo" name="role" value={hero.role} wide />
            <Field
              label="Manifesto"
              name="manifesto"
              value={hero.manifesto}
              wide
              area
            />
            <Field
              label="CTA principal"
              name="primaryCtaLabel"
              value={hero.primaryCtaLabel}
            />
            <Field
              label="Destino"
              name="primaryCtaUrl"
              value={hero.primaryCtaUrl}
            />
            <Field
              label="CTA secundário"
              name="secondaryCtaLabel"
              value={hero.secondaryCtaLabel}
            />
            <Field
              label="Destino"
              name="secondaryCtaUrl"
              value={hero.secondaryCtaUrl}
            />
          </div>
        </section>
        <section>
          <h2>Princípios</h2>
          <Field
            label="Um por linha: Título | Descrição"
            name="principles"
            value={hero.principles
              .sort((a, b) => a.order - b.order)
              .map((item) => `${item.title} | ${item.description}`)
              .join("\n")}
            wide
            area
            hint="A ordem das linhas define a ordem de exibição."
          />
        </section>
        <section>
          <h2>Letreiro vivo</h2>
          <div className={styles.fields}>
            <Field
              label="Frases — uma por linha"
              name="marqueeLines"
              value={hero.marquee.lines.join("\n")}
              wide
              area
            />
            <Field
              label="Velocidades em segundos"
              name="marqueeSpeeds"
              value={hero.marquee.speeds.join(", ")}
              hint="Ex.: 62, 72, 78"
            />
            <Field
              label="Direções"
              name="marqueeDirections"
              value={hero.marquee.directions.join(", ")}
              hint="normal ou reverse"
            />
            <Field
              label="Tempo de troca"
              name="switchDuration"
              value={hero.marquee.switchDuration}
              type="number"
            />
            <label className={styles.field}>
              <span>Animação</span>
              <select name="animation" defaultValue={hero.marquee.animation}>
                <option value="alternate">Alternada</option>
                <option value="continuous">Contínua</option>
              </select>
            </label>
          </div>
        </section>
        <FormActions cancel="/studio" />
      </form>
    </main>
  );
}

export function ProjectsEditor({
  items,
  editing,
  basePath = "/studio",
}: {
  items: CmsProject[];
  editing?: CmsProject;
  basePath?: string;
}) {
  return (
    <main className={styles.main}>
      <Header
        eyebrow="CONTEÚDO"
        title="Projetos"
        action={
          <Link
            className={styles.preview}
            href={`${basePath}/projects?edit=new`}
          >
            + Novo projeto
          </Link>
        }
      />
      {editing && (
        <form className={styles.editor} action={saveProject}>
          <section>
            <h2>Informações gerais</h2>
            <input type="hidden" name="id" value={editing.id} />
            <div className={styles.fields}>
              <Field label="Nome" name="title" value={editing.title} required />
              <Field label="Slug" name="slug" value={editing.slug} />
              <ProjectCategory value={editing.category} />
              <Field label="Ano" name="year" value={editing.year} />
              <Field
                label="Ordem"
                name="order"
                value={editing.order}
                type="number"
              />
              <label className={styles.check}>
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={editing.featured}
                />
                Projeto em destaque
              </label>
            </div>
          </section>
          <section>
            <h2>Conteúdo</h2>
            <div className={styles.fields}>
              <Field
                label="Descrição curta"
                name="shortDescription"
                value={editing.shortDescription}
                wide
                area
              />
              <Field
                label="Descrição completa"
                name="fullDescription"
                value={editing.fullDescription}
                wide
                area
              />
              <Field
                label="Tecnologias"
                name="technologies"
                value={editing.technologies.join(", ")}
              />
              <Field
                label="Stack alternativa"
                name="stack"
                value={editing.stack.join(", ")}
              />
              <Field
                label="Objetivo"
                name="objective"
                value={editing.objective}
                wide
                area
              />
              <Field
                label="Desafios"
                name="challenges"
                value={editing.challenges}
                wide
                area
              />
              <Field
                label="Solução"
                name="solution"
                value={editing.solution}
                wide
                area
              />
              <Field
                label="Processo"
                name="process"
                value={editing.process}
                wide
                area
              />
              <Field
                label="Resultados"
                name="results"
                value={editing.results}
                wide
                area
              />
              <Field
                label="Aprendizados"
                name="learnings"
                value={editing.learnings}
                wide
                area
              />
            </div>
          </section>
          <section>
            <h2>Mídia e links</h2>
            <div className={styles.fields}>
              <MediaUpload
                label="Imagem hero"
                name="heroImage"
                initialValue={editing.heroImage}
                accept="image"
                scope="projects"
                kind="hero"
              />
              <MediaUpload
                label="Thumbnail"
                name="thumbnail"
                initialValue={editing.thumbnail}
                accept="image"
                scope="projects"
                kind="thumbnail"
              />
              <MediaUpload
                label="Vídeo demo"
                name="previewVideo"
                initialValue={editing.previewVideo}
                accept="video"
                scope="projects"
                kind="demo"
                wide
              />
              <MediaUpload
                label="Galeria"
                name="gallery"
                initialValue={editing.gallery}
                accept="image"
                scope="projects"
                kind="galeria"
                multiple
                wide
              />
              <Field label="URL Demo" name="demoUrl" value={editing.demoUrl} />
              <Field
                label="URL Repositório"
                name="githubUrl"
                value={editing.githubUrl}
              />
              <Field
                label="URL Case opcional"
                name="caseUrl"
                value={editing.caseUrl}
              />
              <Field label="Tags" name="tags" value={editing.tags.join(", ")} />
            </div>
          </section>
          <FormActions cancel={`${basePath}/projects`} />
        </form>
      )}
      <StudioList entity="projects" items={items} basePath={basePath} />
    </main>
  );
}

export function LabsEditor({
  items,
  editing,
  basePath = "/studio",
}: {
  items: CmsLab[];
  editing?: CmsLab;
  basePath?: string;
}) {
  return (
    <main className={styles.main}>
      <Header
        eyebrow="EXPERIMENTOS"
        title="Projetos Lab"
        action={
          <Link className={styles.preview} href={`${basePath}/lab?edit=new`}>
            + Novo projeto Lab
          </Link>
        }
      />
      {editing && (
        <form className={styles.editor} action={saveLab}>
          <section>
            <h2>{editing.id ? "Editar experimento" : "Novo experimento"}</h2>
            <input type="hidden" name="id" value={editing.id} />
            <div className={styles.fields}>
              <Field label="Nome" name="title" value={editing.title} required />
              <Field label="Slug" name="slug" value={editing.slug} />
              <Field
                label="Categoria"
                name="category"
                value={editing.category}
              />
              <Field
                label="Resumo"
                name="description"
                value={editing.description}
                wide
                area
              />
              <Field
                label="Tecnologias"
                name="technologies"
                value={editing.technologies.join(", ")}
              />
              <Field
                label="Data"
                name="date"
                value={editing.date}
                type="date"
              />
              <MediaUpload
                label="Thumbnail"
                name="image"
                initialValue={editing.image}
                accept="image"
                scope="labs"
                kind="thumbnail"
              />
              <Field
                label="Conteúdo do experimento"
                name="caseContent"
                value={editing.caseContent}
                wide
                area
              />
              <MediaUpload
                label="Galeria"
                name="gallery"
                initialValue={editing.gallery}
                accept="image"
                scope="labs"
                kind="galeria"
                multiple
                wide
              />
              <Field
                label="Links (Rótulo|URL)"
                name="links"
                value={editing.links
                  .map((item) => `${item.label}|${item.url}`)
                  .join("\n")}
                wide
                area
              />
              <Field
                label="Ordem"
                name="order"
                value={editing.order}
                type="number"
              />
            </div>
            <FormActions cancel={`${basePath}/lab`} />
          </section>
        </form>
      )}
      <StudioList entity="labs" items={items} basePath={basePath} />
    </main>
  );
}

export function SectionsEditor({ sections }: { sections: CmsSections }) {
  return (
    <main className={styles.main}>
      <Header eyebrow="SEÇÕES PÚBLICAS" title="Sobre e contato" />
      <form className={styles.editor} action={saveSections}>
        <section>
          <h2>Conteúdo</h2>
          <div className={styles.fields}>
            <Field
              label="Título Sobre"
              name="aboutTitle"
              value={sections.aboutTitle}
            />
            <Field
              label="Texto Sobre"
              name="aboutBody"
              value={sections.aboutBody}
              wide
              area
              hint="Separe parágrafos com uma linha vazia. A diagramação pública é automática."
            />
            <Field
              label="Título Contato"
              name="contactTitle"
              value={sections.contactTitle}
              wide
            />
            <Field
              label="Disponibilidade"
              name="availability"
              value={sections.availability}
            />
          </div>
        </section>
        <section>
          <h2>Contatos</h2>
          <div className={styles.fields}>
            <Field
              label="E-mail"
              name="contactEmail"
              value={sections.contactEmail}
              type="email"
            />
            <Field
              label="LinkedIn (URL completa)"
              name="linkedinUrl"
              value={sections.linkedinUrl}
              type="url"
            />
            <Field
              label="GitHub (URL completa)"
              name="githubUrl"
              value={sections.githubUrl}
              type="url"
            />
            <Field
              label="Número ou link do WhatsApp"
              name="whatsappUrl"
              value={sections.whatsappUrl}
              wide
              hint="Aceita o número com DDI ou um link wa.me. O Studio converte o número em link direto e dá destaque ao WhatsApp no site."
            />
          </div>
        </section>
        <FormActions cancel="/studio" />
      </form>
    </main>
  );
}

export function CasesEditor({
  items,
  projects,
  editing,
}: {
  items: CmsCase[];
  projects: CmsProject[];
  editing?: CmsCase;
}) {
  return (
    <main className={styles.main}>
      <Header eyebrow="LEGADO" title="Cases relacionados" />
      {editing && (
        <form className={styles.editor} action={saveCase}>
          <input type="hidden" name="id" value={editing.id} />
          <div className={styles.fields}>
            <Field label="Título" name="title" value={editing.title} required />
            <Field label="Slug" name="slug" value={editing.slug} />
            <label className={styles.field}>
              <span>Projeto</span>
              <select name="projectId" defaultValue={editing.projectId}>
                {projects.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>
            {(
              [
                "summary",
                "problem",
                "research",
                "architecture",
                "design",
                "development",
                "results",
                "learnings",
              ] as const
            ).map((name) => (
              <Field
                key={name}
                label={name}
                name={name}
                value={editing[name]}
                wide
                area
              />
            ))}
            <MediaUpload
              label="Galeria"
              name="gallery"
              initialValue={editing.gallery}
              accept="image"
              scope="cases"
              kind="galeria"
              multiple
              wide
            />
            <MediaUpload
              label="Vídeos"
              name="videos"
              initialValue={editing.videos}
              accept="video"
              scope="cases"
              kind="video"
              multiple
              wide
            />
            <Field
              label="Links"
              name="links"
              value={editing.links
                .map((item) => `${item.label}|${item.url}`)
                .join("\n")}
              wide
              area
            />
          </div>
          <FormActions cancel="/dashboard/cases" />
        </form>
      )}
      <p>
        Os novos projetos mantêm o case no próprio editor. Este módulo preserva
        conteúdo anterior.
      </p>
      <div className={styles.list}>
        {items.map((item) => (
          <article className={styles.row} key={item.id}>
            {item.title}
          </article>
        ))}
      </div>
    </main>
  );
}
