import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Compass, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Logo } from "./Logo";
import { navChime } from "@/lib/sound";

const LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/radio", label: "Programación" },
  { to: "/podcast", label: "Podcast" },
  { to: "/comunidad", label: "Comunidad" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function SiteNav({ explore, onExplore }: { explore: boolean; onExplore: () => void }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", escape); };
  }, [open]);
  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav aria-label="Navegación principal" className="nav-surface mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-xl px-4 py-2.5">
        <Link to="/" onClick={navChime} className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-sm font-bold leading-tight">WEIUTSO<span className="block text-[10px] font-medium tracking-widest text-primary">IU CONNECTION</span></span>
        </Link>
        <div className="hidden gap-2 lg:flex">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={navChime} className="rounded-lg px-3 py-3 text-sm text-foreground transition hover:bg-secondary" activeProps={{ className: "bg-primary/15 !text-primary" }} activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
        </div>
        <Button variant="secondary" size="icon" className="h-11 w-11 shrink-0 border border-input [&_svg]:size-6" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </nav>
      {open && (
        <div id="site-menu" className="nav-surface mx-auto mt-3 flex max-h-[calc(100dvh-108px)] max-w-6xl flex-col gap-2 overflow-y-auto rounded-xl p-3 lg:ml-auto lg:mr-0 lg:max-w-sm">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => { navChime(); setOpen(false); }} className="rounded-lg px-4 py-3 text-base font-semibold text-foreground transition hover:bg-secondary lg:hidden" activeProps={{ className: "bg-primary/15 text-primary" }} activeOptions={{ exact: true }}>{l.label}</Link>
          ))}
          <div className="mt-1 border-t pt-3 lg:mt-0 lg:border-0 lg:pt-0">
            <Button variant="secondary" className="h-12 w-full justify-start px-4 text-base" onClick={() => { onExplore(); setOpen(false); }}>
              {explore ? <X /> : <Compass className="text-primary" />}
              {explore ? "Volver a la página" : "Explorar el estudio"}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
