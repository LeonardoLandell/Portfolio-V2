"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { deleteEntity, reorderEntity } from "../actions";
import styles from "../Dashboard.module.css";

type Item = { id: string; title: string; updatedAt: string };
export function StudioList({ entity, items, basePath }: { entity: "projects" | "labs"; items: Item[]; basePath: string }) {
  const [ordered, setOrdered] = useState(items);
  const [dragged, setDragged] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const segment = entity === "labs" ? "lab" : "projects";
  const remove = deleteEntity.bind(null, entity);
  const drop = (target: string) => {
    if (!dragged || dragged === target) return;
    const next = [...ordered];
    const from = next.findIndex((item) => item.id === dragged);
    const to = next.findIndex((item) => item.id === target);
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setOrdered(next);
    setDragged(null);
    startTransition(() => reorderEntity(entity, next.map((entry) => entry.id)));
  };
  return <div className={styles.list} aria-busy={pending}>{ordered.length ? ordered.map((item) => <article className={styles.row} draggable onDragStart={() => setDragged(item.id)} onDragOver={(event) => event.preventDefault()} onDrop={() => drop(item.id)} key={item.id}><span className={styles.drag} title="Arraste para reordenar">⋮⋮</span><div><strong>{item.title}</strong><small> · {item.updatedAt ? new Date(item.updatedAt).toLocaleDateString("pt-BR") : "novo"}</small></div><div className={styles.rowActions}><Link href={`${basePath}/${segment}?edit=${item.id}`}>Editar</Link><form action={remove}><input type="hidden" name="id" value={item.id} /><button className={styles.danger}>Remover</button></form></div></article>) : <article className={styles.row}>Nenhum item cadastrado.</article>}</div>;
}
