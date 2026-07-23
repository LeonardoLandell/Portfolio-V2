import { redirect } from "next/navigation";
import { isAuthenticated } from "@/cms/auth";
import { loginAction } from "@/app/dashboard/actions";
import styles from "@/app/dashboard/Dashboard.module.css";
export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) { if (await isAuthenticated()) redirect("/studio"); const { error } = await searchParams; return <main className={styles.login}><form action={loginAction}><small>AMBIENTE PRIVADO</small><h1>Studio CMS</h1><p>Conteúdo do portfólio, sem distrações.</p><label className={styles.field}><span>Senha</span><input name="password" type="password" autoFocus required /></label>{error && <p className={styles.error}>Senha inválida.</p>}<button className={styles.submit}>Entrar</button></form></main>; }
