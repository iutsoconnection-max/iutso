import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { click, navChime } from "@/lib/sound";
import { SOCIALS } from "@/lib/social";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y participación — WEIUTSO" },
      { name: "description", content: "Envía ideas, propuestas de emprendimiento o avisos de actividades del campus a la radio del IUTSO." },
      { property: "og:title", content: "Contacto y participación — WEIUTSO" },
      { property: "og:description", content: "Tu voz en la radio del IUTSO." },
    ],
  }),
  component: Contacto,
});

const TYPES = ["Idea", "Emprendimiento", "Actividad del campus"];

function Contacto() {
  const [type, setType] = useState<string>(TYPES[0]!);
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <SectionTitle eyebrow="Participa" title={<>Que la IU <span className="text-gradient">se entere a tiempo</span></>} sub="Envíanos tu idea, tu emprendimiento o avísanos de una actividad del campus antes de que pase." />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <form onSubmit={(e) => { e.preventDefault(); navChime(); setSent(true); (e.target as HTMLFormElement).reset(); }} className="glass space-y-4 rounded-3xl p-6">
          {sent ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-3 text-xl font-bold">¡Recibido!</h3>
              <p className="text-muted-foreground">El equipo de WEIUTSO revisará tu propuesta.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-4 text-sm text-primary underline">Enviar otra</button>
            </motion.div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => <button type="button" key={t} onClick={() => { click(); setType(t); }} className={`rounded-full px-4 py-2 text-sm ${type === t ? "bg-gradient-brand text-primary-foreground" : "bg-muted"}`}>{t}</button>)}
              </div>
              <input required placeholder="Tu nombre" className="w-full rounded-xl border bg-input/30 px-4 py-3 outline-none focus:border-primary" />
              <input required type="email" placeholder="Correo" className="w-full rounded-xl border bg-input/30 px-4 py-3 outline-none focus:border-primary" />
              <textarea required rows={5} placeholder={`Cuéntanos sobre tu ${type.toLowerCase()}…`} className="w-full rounded-xl border bg-input/30 px-4 py-3 outline-none focus:border-primary" />
              <button className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-semibold text-primary-foreground shadow-glow active:scale-95"><Send className="h-4 w-4" /> Enviar</button>
            </>
          )}
        </form>
        <div className="space-y-6">
          <div className="glass rounded-3xl p-6">
            <h3 className="mb-4 font-bold">Síguenos</h3>
            <div className="flex flex-wrap gap-2">
              {SOCIALS.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" onClick={click} className="rounded-full bg-muted px-4 py-2 text-sm transition hover:bg-primary/20 hover:text-primary">{s.name}</a>)}
            </div>
          </div>
          <div className="glass rounded-3xl p-6">
            <h3 className="mb-1 font-bold">QR para los pasillos</h3>
            <p className="mb-4 text-sm text-muted-foreground">Imprime y pega en carteleras. Al escanearlos abren la red que corresponde.</p>
            <div className="grid grid-cols-2 gap-3">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" onClick={click} className="block rounded-lg transition hover:-translate-y-0.5">
                  <img src={s.qr} alt={s.qrAlt} width={512} height={512} loading="lazy" className="aspect-square w-full rounded-lg bg-white p-2" />
                  <p className="mt-1 text-center text-xs font-semibold text-muted-foreground">{s.name}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
