import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PageShell, SectionTitle } from "@/components/PageShell";
import { EPISODES, fmt } from "@/lib/content";
import { click } from "@/lib/sound";

export const Route = createFileRoute("/podcast")({
  head: () => ({
    meta: [
      { title: "Podcast y episodios — WEIUTSO" },
      { name: "description", content: "Temporadas y episodios del podcast IU Connection con escaleta interactiva." },
      { property: "og:title", content: "Podcast y episodios — WEIUTSO" },
      { property: "og:description", content: "Escucha bajo demanda las historias de la IU." },
    ],
  }),
  component: Podcast,
});

function Podcast() {
  const [season, setSeason] = useState(1);
  const [sel, setSel] = useState(EPISODES[0]!.id);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ep = EPISODES.find((e) => e.id === sel)!;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => (x + 1 >= ep.duration ? (setPlaying(false), ep.duration) : x + 1)), 1000);
    return () => clearInterval(id);
  }, [playing, ep.duration]);

  const choose = (id: string) => { click(); setSel(id); setT(0); setPlaying(true); };
  const activeMark = [...ep.marks].reverse().find((m) => t >= m.t);

  return (
    <PageShell>
      <SectionTitle eyebrow="On demand" title={<>Podcast <span className="text-gradient">& episodios</span></>} sub="Elige una temporada, dale play y salta por la escaleta." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="mb-4 flex gap-2">
            {[1, 2].map((s) => <button key={s} onClick={() => { click(); setSeason(s); }} className={`rounded-full px-4 py-2 text-sm ${season === s ? "bg-gradient-brand text-primary-foreground" : "glass text-muted-foreground"}`}>Temporada {s}</button>)}
          </div>
          <div className="space-y-3">
            {EPISODES.filter((e) => e.season === season).map((e) => (
              <motion.button key={e.id} layout whileTap={{ scale: 0.98 }} onClick={() => choose(e.id)} className={`glass flex w-full items-center gap-4 rounded-2xl p-4 text-left ${sel === e.id ? "border-primary/60" : ""}`}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><Play className="h-4 w-4" /></span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">T{e.season} · E{e.n} · {fmt(e.duration)}</p>
                  <p className="font-display font-semibold">{e.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div key={ep.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-3xl p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Reproduciendo · {activeMark?.label}</p>
          <h2 className="mt-1 text-2xl font-bold">{ep.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{ep.desc}</p>
          <div className="mt-6 flex items-center gap-4">
            <button onClick={() => { click(); setPlaying(!playing); }} aria-label={playing ? "Pausar episodio" : "Reproducir episodio"} className="grid h-14 w-14 place-items-center rounded-full bg-gradient-brand text-primary-foreground shadow-glow active:scale-90">
              {playing ? <Pause /> : <Play className="translate-x-0.5" />}
            </button>
            <div className="flex-1">
              <div className="relative h-2 cursor-pointer rounded-full bg-muted" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setT(Math.round(((e.clientX - r.left) / r.width) * ep.duration)); }}>
                <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${(t / ep.duration) * 100}%` }} />
                {ep.marks.map((m) => <span key={m.t} className="absolute top-1/2 h-3 w-1 -translate-y-1/2 rounded bg-foreground/60" style={{ left: `${(m.t / ep.duration) * 100}%` }} />)}
              </div>
              <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>{fmt(t)}</span><span>{fmt(ep.duration)}</span></div>
            </div>
          </div>
          <h3 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Escaleta</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {ep.marks.map((m) => (
              <button key={m.t} onClick={() => { click(); setT(m.t); setPlaying(true); }} className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition active:scale-95 ${activeMark?.t === m.t ? "bg-primary/15 text-primary" : "bg-muted/60"}`}>
                <span>{m.label}</span><span className="font-mono text-xs">{fmt(m.t)}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </PageShell>
  );
}
