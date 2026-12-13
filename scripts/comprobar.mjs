// Runs before every build (npm "prebuild"): stops it if a note mentions material that must never be published
// (private working files or data whose terms don't allow reuse) or lacks the basics.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIR = "src/content/notas";
// Terms that must never appear: a few generic ones here, plus the private ones from the PALABRAS_PRIVADAS secret
// (comma-separated), so that this public repository doesn't list them.
const FORBIDDEN = ["finect", ...(process.env.PALABRAS_PRIVADAS ?? "").split(",")]
  .map((w) => w.trim().toLowerCase())
  .filter(Boolean);
let errors = 0;

for (const f of readdirSync(DIR).filter((x) => x.endsWith(".md"))) {
  const text = readFileSync(join(DIR, f), "utf8");
  const low = text.toLowerCase();
  for (const w of FORBIDDEN) {
    if (low.includes(w)) { console.error(`${f}: menciona «${w}»`); errors++; }
  }
  for (const [, img] of text.matchAll(/\]\((img\/[^)]+)\)/g)) {
    if (!existsSync(join(DIR, img))) { console.error(`${f}: falta la imagen ${img}`); errors++; }
  }
}
if (errors) { console.error(`${errors} problema(s): no se construye la web.`); process.exit(1); }
console.log("Comprobación de las notas: OK");
