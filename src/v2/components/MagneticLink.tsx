"use client";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import styles from "./Foundation.module.css";

export function MagneticLink({ href, children, className="", external=false }: { href:string; children:ReactNode; className?:string; external?:boolean }) {
  const move=(event:MouseEvent<HTMLAnchorElement>)=>{const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty("--mx",`${(event.clientX-rect.left-rect.width/2)*.12}px`);event.currentTarget.style.setProperty("--my",`${(event.clientY-rect.top-rect.height/2)*.12}px`)};
  const reset=(event:MouseEvent<HTMLAnchorElement>)=>{event.currentTarget.style.setProperty("--mx","0px");event.currentTarget.style.setProperty("--my","0px")};
  const props={className:`${styles.magnetic} ${className}`,onMouseMove:move,onMouseLeave:reset,...(external?{target:"_blank",rel:"noreferrer"}:{})};
  return external?<a href={href} {...props}>{children}</a>:<Link href={href} {...props}>{children}</Link>;
}
