/* =====================================================================
   ACTIVIDADES DE MANOS VOLUNTARIAS
   Para añadir una noticia nueva: copia un bloque completo (desde "{" hasta "},"),
   pégalo justo debajo de la línea "const ACTIVIDADES = [" y cambia los textos.
   No hace falta ordenarlas: la página pone arriba la más reciente.
   Respeta las comillas "" y las comas. Guía completa: GUIA-ACTIVIDADES.md
   ---------------------------------------------------------------------
   titulo : título de la noticia
   fecha  : AAAA-MM-DD (por ejemplo 2026-12-15)
   tipo   : Mercadillo, Reparto de material, Catástrofes u Otras
   texto  : unas líneas contando qué se hizo
   fotos  : nombres de las fotos subidas a la carpeta fotos/, por ejemplo
            ["fotos/mercadillo1.jpg", "fotos/mercadillo2.jpg"]  (o [] si no hay)
   video  : enlace al vídeo de YouTube, Instagram o TikTok (o "" si no hay)
   ===================================================================== */
const ACTIVIDADES = [
  {
    titulo: "[Ejemplo] Mercadillo solidario",
    fecha: "2026-12-01",
    tipo: "Mercadillo",
    texto: "Texto de ejemplo: aquí se cuenta qué mercadillo fue, dónde, cuánto se recaudó y para qué se usará. Sustituir por la información real.",
    fotos: [],
    video: ""
  },
  {
    titulo: "[Ejemplo] Reparto de material",
    fecha: "2026-11-15",
    tipo: "Reparto de material",
    texto: "Texto de ejemplo: aquí se cuenta qué material se repartió (ropa, alimentos, mobiliario...) y a cuántas personas o familias llegó.",
    fotos: [],
    video: "https://www.youtube.com/"
  },
  {
    titulo: "[Ejemplo] Ayuda ante una emergencia",
    fecha: "2026-10-20",
    tipo: "Catástrofes",
    texto: "Texto de ejemplo: aquí se cuenta cómo colaboró la asociación ante una catástrofe.",
    fotos: [],
    video: ""
  }
];
