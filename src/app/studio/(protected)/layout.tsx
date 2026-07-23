import Link from "next/link";
import { requireAuth } from "@/cms/auth";
import { logoutAction } from "@/app/dashboard/actions";
import styles from "@/app/dashboard/Dashboard.module.css";
export default async function ProtectedStudio({ children }: { children: React.ReactNode }) { await requireAuth(); return <div className={styles.shell}><header className={styles.header}><Link className={styles.brand} href="/studio"><b>LL</b><span>Studio CMS</span></Link><nav className={styles.nav} aria-label="Módulos do Studio"><Link href="/studio/hero">Hero</Link><Link href="/studio/projects">Projetos</Link><Link href="/studio/lab">Lab</Link><Link href="/studio/settings">Sobre e contato</Link></nav><div className={styles.adminActions}><Link href="/" target="_blank">Ver portfólio ↗</Link><form action={logoutAction}><button className={styles.logout}>Sair</button></form></div></header>{children}</div>; }
