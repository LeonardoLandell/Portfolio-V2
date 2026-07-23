"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navigation } from "../content/site";
import styles from "./Foundation.module.css";

export function SiteFrame({ children }: { children:ReactNode }) {
  const root=useRef<HTMLDivElement>(null);const [active,setActive]=useState("hero");const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;root.current?.style.setProperty("--progress",`${max>0?scrollY/max:0}`);setScrolled(scrollY>20)};const sections=navigation.map(({id})=>document.getElementById(id)).filter(Boolean) as HTMLElement[];const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id)}),{rootMargin:"-35% 0px -55%"});sections.forEach(section=>observer.observe(section));update();addEventListener("scroll",update,{passive:true});return()=>{removeEventListener("scroll",update);observer.disconnect()}},[]);
  return <div ref={root} className={`${styles.shell} ${styles.pageTransition}`}><a className={styles.skip} href="#hero">Pular para o conteúdo</a><div className={styles.progress}/><header className={`${styles.header} ${scrolled?styles.headerScrolled:""}`}><a className={styles.brand} href="#hero">Landell Studio</a><nav className={styles.nav} aria-label="Navegação principal">{navigation.map(item=><a key={item.id} href={`#${item.id}`} data-active={active===item.id}>{item.label}</a>)}</nav><p className={styles.availability}>Disponível para projetos</p></header>{children}</div>;
}
