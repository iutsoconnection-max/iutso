// Shared studio layout + zone data (no three.js imports, safe for SSR).
export type Vec3 = [number, number, number];
export type View = { pos: Vec3; look: Vec3 };

export const PEOPLE = [
  { name: "Andrea", role: "Conducción", skin: "#c98b62", shirt: "#2fd0e0", hair: "#2a1a12", angle: 0.35 },
  { name: "Luis", role: "Producción", skin: "#8d5a3b", shirt: "#4ff0b8", hair: "#111111", angle: 1.6 },
  { name: "Mariana", role: "Invitada", skin: "#e8b48f", shirt: "#f2c14e", hair: "#6b3a1f", angle: 2.85 },
  { name: "Carlos", role: "Técnico de sonido", skin: "#b07650", shirt: "#e85d75", hair: "#2b2b2b", angle: 4.1 },
  { name: "Valentina", role: "Redes sociales", skin: "#d9a07a", shirt: "#9b8cff", hair: "#3b2416", angle: 5.3 },
] as const;

export const SEAT_R = 2.35;

export function seat(i: number): Vec3 {
  const a = PEOPLE[i]!.angle;
  return [Math.cos(a) * SEAT_R, 0, Math.sin(a) * SEAT_R];
}

function personView(i: number): View {
  const a = PEOPLE[i]!.angle + Math.PI + 0.25;
  return { pos: [Math.cos(a) * 0.7, 1.95, Math.sin(a) * 0.7], look: [...seatHead(i)] as Vec3 };
}
function seatHead(i: number): Vec3 {
  const [x, , z] = seat(i);
  return [x, 1.7, z];
}

export type ZoneId = "tocadiscos" | "cuadro" | "redes" | "mesa" | `persona-${number}`;
export type Zone = { id: ZoneId; label: string; title: string; text: string; view: View };

export const ZONES: Zone[] = [
  { id: "mesa", label: "Mesa", title: "La mesa de grabación", text: "Micrófonos, consola y cinco voces del IUTSO conectando historias, ideas y experiencias en cada emisión.", view: { pos: [4.5, 4.2, 4.5], look: [0, 1.1, 0] } },
  { id: "tocadiscos", label: "Tocadiscos", title: "El rincón del vinilo", text: "Nuestro tocadiscos guarda los clásicos que abren cada programa. Aquí empezó la música de WEIUTSO.", view: { pos: [-3.4, 2.4, -3.4], look: [-5.6, 1.1, -5.6] } },
  { id: "cuadro", label: "Cuadro", title: "Guglielmo Marconi", text: "Pionero de la radio: en 1895 envió las primeras señales inalámbricas. Su retrato nos recuerda de dónde viene todo.", view: { pos: [-3.2, 2.7, -1.6], look: [-6.9, 2.7, -1.6] } },
  { id: "redes", label: "Redes", title: "En vivo en nuestras redes", text: "Así se ve la transmisión en TikTok e Instagram: dos de nuestros locutores conversando en directo.", view: { pos: [3.1, 2.6, -1.6], look: [6.9, 2.6, -1.6] } },
  ...PEOPLE.map((p, i) => ({ id: `persona-${i}` as ZoneId, label: p.name, title: `${p.name} · ${p.role}`, text: `${p.name} forma parte del equipo de IU Connection. Haz clic en otra persona o rincón para cambiar de ángulo.`, view: personView(i) })),
];

export const PAGE_VIEWS: Record<string, View> = {
  "/": { pos: [9, 7.5, 9], look: [0, 1, 0] },
  "/radio": personView(1),
  "/podcast": personView(3),
  "/comunidad": { pos: [0, 3.2, 6.5], look: [0, 1.6, -2] },
  "/contacto": personView(4),
};

export function viewFor(path: string, focus: ZoneId | null): View {
  if (focus) return ZONES.find((z) => z.id === focus)?.view ?? PAGE_VIEWS["/"]!;
  return PAGE_VIEWS[path] ?? PAGE_VIEWS["/"]!;
}
