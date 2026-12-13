export const SITE = {
  title: "Liquidez y ciclo", // provisional
  tagline: "Cuaderno de investigación sobre mercados",
  description:
    "Notas de inversión con datos: liquidez, Fed, inflación, ciclos de mercado y fondos, explicados con datos abiertos, gráficos reproducibles y sus fuentes.",
  email: "contacto@example.com", // TODO: the blog's own address (never a personal one)
};

export const SERIES = [
  { id: "fed-y-liquidez", n: "2", nombre: "Liquidez, Fed y mercado", lema: "Cómo se mueve el dinero entre los bancos centrales y los mercados." },
  { id: "metodos", n: "1", nombre: "Herramientas cuantitativas", lema: "Kalman, GARCH, Markov, Monte Carlo y Bayes, con datos reales." },
  { id: "inflacion", n: "3", nombre: "Inflación y tipos", lema: "Los cuadrantes, 2022, los tipos reales y el petróleo." },
  { id: "refugios", n: "4", nombre: "Refugios", lema: "Dólar, oro y bitcoin: de qué protege cada uno." },
  { id: "episodios", n: "5", nombre: "Episodios del mercado", lema: "La historia que se repite, o no: de 2000 a hoy." },
  { id: "fondos", n: "6", nombre: "Los tipos de fondos", lema: "Cada categoría en cada entorno de mercado." },
  { id: "cartera", n: "7", nombre: "Construir una cartera", lema: "Lo que aguanta los datos: reserva, núcleo y táctica." },
  { id: "escenarios", n: "8", nombre: "Escenarios y ventaja", lema: "Probabilidades, lo que descuenta el mercado y la ventaja." },
  { id: "aciertos-y-fallos", n: "9", nombre: "Aciertos y fallos", lema: "Lo que dijimos, lo que pasó y lo que aprendimos." },
  { id: "buffett", n: "10", nombre: "Buffett, leído con datos", lema: "Sus cartas frente a los datos." },
  { id: "carta", n: "11", nombre: "La carta del domingo", lema: "La semana en los mercados, cada domingo." },
  { id: "herramientas", n: "12", nombre: "Herramientas y datos gratis", lema: "FRED, BIS y cómo hacerlo uno mismo." },
] as const;

export const serieDe = (id: string) => SERIES.find((s) => s.id === id);

export const fecha = (d: Date) =>
  d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

export const minutos = (texto: string) => Math.max(1, Math.round(texto.split(/\s+/).length / 220));

// Links that work at the domain root and under a GitHub Pages project path (/<repo>/)
export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
