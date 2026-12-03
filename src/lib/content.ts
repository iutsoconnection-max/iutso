export const PROGRAMS = [
  { id: "conexion", name: "Conexión IUTSO", tagline: "Historias y novedades del instituto", category: "Institucional", day: "Lun · Mié", time: "8:00 AM", duration: 30 },
  { id: "ideas", name: "Ideas que Emprenden", tagline: "Proyectos y emprendimientos estudiantiles", category: "Emprendimiento", day: "Mar · Jue", time: "10:00 AM", duration: 25 },
  { id: "entre", name: "Entre Clases", tagline: "Actualidad al ritmo del día", category: "Actualidad", day: "Lun a Vie", time: "12:30 PM", duration: 15 },
  { id: "english", name: "English Corner En 60 Segundos", tagline: "Una cápsula de inglés en un minuto", category: "Educación", day: "Diario", time: "3:00 PM", duration: 1 },
] as const;

export const EPISODES = [
  {
    id: "e1", season: 1, n: 1, title: "Sintonizando nuestra voz", duration: 1500,
    desc: "El episodio piloto: quiénes somos y por qué la IU necesita su propia radio.",
    marks: [{ t: 0, label: "Intro" }, { t: 180, label: "Conversatorio" }, { t: 960, label: "Encuesta" }, { t: 1320, label: "Cierre" }],
  },
  {
    id: "e2", season: 1, n: 2, title: "Detrás de las aulas: Historias de vida", duration: 1800,
    desc: "Profesores y estudiantes comparten los caminos que los trajeron al IUTSO.",
    marks: [{ t: 0, label: "Intro" }, { t: 150, label: "Conversatorio" }, { t: 1200, label: "Encuesta" }, { t: 1620, label: "Cierre" }],
  },
  {
    id: "e3", season: 1, n: 3, title: "Innovación y Proyectos", duration: 1620,
    desc: "Los proyectos de grado y emprendimientos que están cambiando el campus.",
    marks: [{ t: 0, label: "Intro" }, { t: 120, label: "Conversatorio" }, { t: 1080, label: "Encuesta" }, { t: 1440, label: "Cierre" }],
  },
  {
    id: "e4", season: 2, n: 1, title: "Voz Estudiantil", duration: 1380,
    desc: "Micrófono abierto: inquietudes, propuestas y opiniones de la comunidad.",
    marks: [{ t: 0, label: "Intro" }, { t: 90, label: "Conversatorio" }, { t: 900, label: "Encuesta" }, { t: 1200, label: "Cierre" }],
  },
];

export const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
