import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Clock, Headphones, Mic2, Users } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { click, navChime } from "@/lib/sound";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WEIUTSO · IU Connection — Radio y podcast del IUTSO" },
      { name: "description", content: "Conectamos historias, ideas y experiencias de la IU. Radio en vivo y podcast del Instituto Universitario de Tecnología Soublette." },
      { property: "og:title", content: "WEIUTSO · IU Connection" },
      { property: "og:description", content: "Radio institucional y podcast del IUTSO. Conectando las nuevas tendencias." },
    ],
  }),
  component: Home,
});

const STATS = [
  { key: "oyentes", label: "Oyentes actuales", icon: Headphones, base: 248, jitter: 12 },
  { key: "eps", label: "Episodios publicados", icon: Mic2, base: 36, jitter: 0 },
  { key: "horas", label: "Horas de transmisión", icon: Clock, base: 1240, jitter: 1 },
  { key: "est", label: "Estudiantes conectados", icon: Users, base: 812, jitter: 6 },
];

function Counter({ value }: { value: number }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let raf = 0;
    const step = () => {
      setShown((s) => { const n = s + (value - s) * 0.15; if (Math.abs(value - n) < 0.5) return value; raf = requestAnimationFrame(step); return n; });
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{Math.round(shown).toLocaleString("es-VE")}</>;
}

function Home() {
  const [vals, setVals] = useState(() => Object.fromEntries(STATS.map((s) => [s.key, s.base])) as Record<string, number>);
  useEffect(() => {
    const id = setInterval(() => {
      setVals((v) => {
        const n = { ...v };
        STATS.forEach((s) => { if (s.jitter) n[s.key] = Math.max(0, (n[s.key] ?? 0) + Math.round((Math.random() - (s.key === "horas" ? 0 : 0.45)) * s.jitter)); });
        return n;
      });
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <PageShell>
      <section className="home-intro flex flex-col justify-center pb-10 sm:min-h-[70vh]">
        <div className="mb-7 flex flex-wrap gap-4">
          <Button asChild size="lg" className="h-12 px-5 font-semibold"><Link to="/radio" onClick={navChime}>Ver programación <ArrowRight /></Link></Button>
          <Button asChild variant="outline" size="lg" className="h-12 px-5 font-semibold"><Link to="/podcast" onClick={navChime}>Escuchar episodios <Headphones /></Link></Button>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-4 inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Conectando las nuevas tendencias
        </motion.p>
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.15] sm:text-6xl sm:leading-[1.1]">
          Conectamos <span className="text-gradient">historias, ideas</span> y experiencias de la IU
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">La radio institucional y el ecosistema de podcast del Instituto Universitario de Tecnología Soublette.</p>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {STATS.map((s) => (
          <motion.button
            key={s.key} whileTap={{ scale: 0.95 }}
            onClick={() => { click(); setVals((v) => ({ ...v, [s.key]: (v[s.key] ?? 0) + 1 })); }}
            className="glass rounded-2xl p-5 text-left transition hover:border-primary/40"
            title="Toca para sumar"
          >
            <s.icon className="mb-3 h-5 w-5 text-primary" />
            <p className="font-display text-3xl font-bold sm:text-4xl"><Counter value={vals[s.key] ?? 0} /></p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </motion.button>
        ))}
      </section>
    </PageShell>
  );
}
