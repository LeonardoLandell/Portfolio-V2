import { Reveal } from "./Reveal";
import styles from "./Foundation.module.css";
export function EmptyState({ code, title, description }: { code:string; title:string; description:string }) { return <Reveal><div className={styles.empty}><span>{code}</span><div><h3>{title}</h3><p>{description}</p></div></div></Reveal> }
