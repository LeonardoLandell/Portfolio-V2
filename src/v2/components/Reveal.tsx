"use client";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Foundation.module.css";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const node=ref.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){node.classList.add(styles.revealed);observer.disconnect()}},{threshold:.12,rootMargin:"0px 0px -8%"});observer.observe(node);return()=>observer.disconnect()},[]);
  return <div ref={ref} className={`${styles.reveal} ${className}`} style={{ transitionDelay:`${delay}ms` }}>{children}</div>;
}
