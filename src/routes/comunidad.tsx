import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { BookOpen, GraduationCap, Sparkles, Target, Users, UserCheck, Zap } from "lucide-react";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { click } from "@/lib/sound";

export const Route = createFileRoute("/comunidad")({
  head: () => ({
    meta: [
      { title: "Comunidad e identidad — WEIUTSO" },
      { name: "description", content: "Misión, propósito y modelo de producción de la radio del IUTSO para estudiantes, profesores, egresados y aspirantes." },
      { property: "og:title", content: "Comunidad e identidad — WEIUTSO" },
      { property: "og:description", content: "La voz universitaria del IUTSO." },
    ],
  }),
  component: Comunidad,
});

const AUD = [
  { id: "est", label: "Estudiantes", icon: Users, text: "Tu micrófono abierto: propone temas, conduce segmentos y suma horas de experiencia real en medios." },
  { id: "prof", label: "Profesores", icon: BookOpen, text: "Comparte investigaciones, clases magistrales en formato cápsula y la historia detrás de tu cátedra." },
  { id: "egr", label: "Egresados", icon: GraduationCap, text: "Cuenta tu trayectoria profesional e inspira a las nuevas cohortes del IUTSO." },
  { id: "asp", label: "Aspirantes", icon: Sparkles, text: "Conoce el día a día de la IU antes de inscribirte, desde la voz de quienes ya están dentro." },
];

const TEAM = ["Dirección", "Producción", "Guion", "Locución A", "Locución B", "Edición", "Técnica", "Redes", "Diseño", "Investigación"];

function Comunidad() {
  const [aud, setAud] = useState(AUD[0]!.id);
  const [solo, setSolo] = useState(false);
  const a = AUD.find((x) => x.id === aud)!;
  return (
    <PageShell>
      <SectionTitle eyebrow="Comunidad" title={<>Una red de <span className="text-gradient">voces</span></>} sub="Visibilizamos el quehacer académico y potenciamos la voz universitaria." />

      <div className="mb-10 grid gap-4 md:grid-cols-[auto_1fr]">
        <div className="flex gap-2 overflow-x-auto md:flex-col">
          {AUD.map((x) => (
            <button key={x.id} onClick={() => { click(); setAud(x.id); }} className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm transition ${aud === x.id ? "bg-gradient-brand text-primary-foreground" : "glass"}`}>
              <x.icon className="h-4 w-4" /> {x.label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass rounded-2xl p-6">
            <a.icon className="mb-3 h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold">Para {a.label.toLowerCase()}</h2>
            <p className="mt-2 text-muted-foreground">{a.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mb-10 grid gap-4 md:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <Target className="mb-3 h-6 w-6 text-primary" />
          <h3 className="text-xl font-bold">Misión</h3>
          <p className="mt-2 text-muted-foreground">Informar, educar y entretener con rigor a toda la comunidad del IUTSO.</p>
        </div>
        <div className="glass rounded-2xl p-6">
          <Zap className="mb-3 h-6 w-6 text-accent" />
          <h3 className="text-xl font-bold">Propósito</h3>
          <p className="mt-2 text-muted-foreground">Visibilizar el quehacer académico y potenciar la voz universitaria dentro y fuera del campus.</p>
        </div>
      </div>

      <div className="glass rounded-3xl p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold">Modelo de producción</h3>
          <div className="flex rounded-full bg-muted p-1 text-sm">
            <button onClick={() => { click(); setSolo(false); }} className={`rounded-full px-4 py-1.5 ${!solo ? "bg-gradient-brand text-primary-foreground" : ""}`}>Equipo de 10</button>
            <button onClick={() => { click(); setSolo(true); }} className={`rounded-full px-4 py-1.5 ${solo ? "bg-gradient-brand text-primary-foreground" : ""}`}>Unipersonal ágil</button>
          </div>
        </div>
        <motion.div layout className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {(solo ? ["Productor integral"] : TEAM).map((r) => (
            <motion.div layout key={r} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-3 text-sm">
              <UserCheck className="h-4 w-4 text-primary" /> {r}
            </motion.div>
          ))}
        </motion.div>
        <p className="mt-4 text-sm text-muted-foreground">{solo ? "Una sola persona cubre guion, locución, edición y publicación con herramientas ágiles." : "Diez roles especializados que rotan por cohorte para formar a estudiantes de marketing digital e ingeniería de sistemas."}</p>
      </div>
    </PageShell>
  );
}
