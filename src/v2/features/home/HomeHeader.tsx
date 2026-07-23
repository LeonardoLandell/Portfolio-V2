import styles from "./Home.module.css";

const navigation = [
  { id: "hero", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "lab", label: "Laboratório" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
];

export function HomeHeader({ availability = "Disponível" }: { availability?: string }) {
  return (
    <>
      <a className={styles.skip} href="#hero">Pular para o conteúdo</a>
      <header className={styles.header} data-header>
        <a className={styles.brand} href="#hero" aria-label="Landell Studio — início">
          <b>LL</b><span>Landell Studio</span>
        </a>
        <nav className={styles.nav} aria-label="Navegação principal">
          {navigation.map((item, index) => (
            <a href={`#${item.id}`} data-nav={item.id} key={item.id}>
              <span>0{index + 1}</span>{item.label}
            </a>
          ))}
        </nav>
        <a className={styles.available} href="#contato" data-magnetic aria-label="Disponível para projetos — iniciar conversa">
          <i aria-hidden="true" />
          <span><small>AGENDA / 01</small>{availability}</span>
        </a>
      </header>
      <div className={styles.progress} data-progress aria-hidden="true" />
    </>
  );
}
