"use client";
import { useEffect, useRef, useState } from "react";
import { saveHero, saveLab, saveProject, saveSections } from "../actions";
export function AutoSave() {
  const marker = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState("Salvo");
  useEffect(() => {
    const form = marker.current?.closest("form");
    if (!form) return;
    const fields = new FormData(form);
    const action = fields.has("firstName") ? saveHero : fields.has("aboutTitle") ? saveSections : fields.has("caseContent") ? saveLab : fields.has("objective") ? saveProject : null;
    const id = form.querySelector<HTMLInputElement>('input[name="id"]');
    if (!action || (id && !id.value)) return;
    const update = (event: Event) => {
      if ((event.target as HTMLInputElement).type === "file") return;
      setStatus("Alterações pendentes");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(async () => {
        setStatus("Salvando…");
        const data = new FormData(form); data.set("_autosave", "1");
        try { await action(data); setStatus(`Salvo às ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`); }
        catch { setStatus("Falha ao salvar"); }
      }, 1200);
    };
    form.addEventListener("input", update);
    return () => { form.removeEventListener("input", update); if (timer.current) clearTimeout(timer.current); };
  }, []);
  return <span ref={marker} className="autosave-status" aria-live="polite">{status}</span>;
}
