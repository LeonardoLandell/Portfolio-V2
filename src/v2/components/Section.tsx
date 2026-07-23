import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import styles from "./Foundation.module.css";
export function Section({ id,index,title,children,className="" }: { id:string;index:string;title:string;children:ReactNode;className?:string }) { return <section id={id} className={`${styles.section} ${className}`}><Reveal><header className={styles.sectionHead}><span className={styles.index}>{index}</span><h2>{title}</h2></header></Reveal>{children}</section> }
