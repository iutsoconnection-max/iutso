import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, Timer } from "lucide-react";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { PROGRAMS } from "@/lib/content";
import { click } from "@/lib/sound";

export const Route = createFileRoute("/radio")({
  head: () => ({
    meta: [
      { title: "Programación — WEIUTSO Radio" },
      { name: "description", content: "Parrilla oficial de WEIUTSO: Conexión IUTSO, Ideas que Emprenden, Entre Clases y English Corner." },
      { property: "og:title", content: "Programación — WEIUTSO Radio" },
      { property: "og:description", content: "Descubre la parrilla de la radio del IUTSO." },
    ],
  }),
  component: Radio,
});

const CATS = ["Todos", ...Array.from(new Set(PROGRAMS.map((p) => p.category)))];

function Radio() {
  const [cat, setCat] = useState("Todos");
  const [open, setOpen] = useState<string | null>(null);
  const list = PROGRAMS.filter((p) => cat === "Todos" || p.category === cat);
  return (
    <PageShell>
      <SectionTitle eyebrow="Parrilla" title={<>Programación <span className="text-gradient">en vivo</span></>} sub="Cuatro bloques para informar, educar y entretener a toda la IU." />
      <div className="mb-6 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button key={c} onClick={() => { click(); setCat(c); }} className={`rounded-full px-4 py-2 text-sm transition active:scale-95 ${cat === c ? "bg-gradient-brand text-primary-foreground" : "glass text-muted-foreground"}`}>{c}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-4 md:grid-cols-2">
        <AnimatePresence>
          {list.map((p) => {
            const isOpen = open === p.id;
            const parts = [
              { name: "Planteamiento", pct: 25 },
              { name: "Nudo central", pct: 55 },
              { name: "Cierre", pct: 20 },
            ];
            return (
              <motion.div layout key={p.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="glass overflow-hidden rounded-2xl">
                <button onClick={() => { click(); setOpen(isOpen ? null : p.id); }} className="flex w-full items-start justify-between gap-4 p-5 text-left">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">{p.category}</span>
                    <h3 className="mt-1 text-xl font-bold">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.tagline}</p>
                    <p className="mt-3 text-xs text-muted-foreground">{p.day} · {p.time} · {p.duration} min</p>
                  </div>
                  <ChevronDown className={`mt-1 h-5 w-5 shrink-0 transition ${isOpen ? "rotate-180 text-primary" : ""}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="space-y-3 border-t px-5 py-4">
                        <div className="flex h-2 overflow-hidden rounded-full bg-muted">
                          {parts.map((x, i) => <motion.div key={x.name} initial={{ width: 0 }} animate={{ width: `${x.pct}%` }} transition={{ delay: i * 0.15 }} className={i === 1 ? "bg-accent" : "bg-primary"} style={{ opacity: 1 - i * 0.2 }} />)}
                        </div>
                        {parts.map((x) => (
                          <div key={x.name} className="flex items-center justify-between text-sm">
                            <span>{x.name}</span>
                            <span className="flex items-center gap-1 text-muted-foreground"><Timer className="h-3.5 w-3.5" />{Math.max(1, Math.round((p.duration * 60 * x.pct) / 100))}s{p.duration > 1 ? ` (${Math.round((p.duration * x.pct) / 100)} min)` : ""}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </PageShell>
  );
}
