type Window = { count: number; resetAt: number };

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

const RULES = [
  { name: "minute", max: 8, ms: MINUTE },
  { name: "jour", max: 50, ms: DAY },
];
/** Plafond tous visiteurs confondus, pour protéger le quota Groq. */
const GLOBAL_PER_DAY = 500;
const MAX_KEYS = 10_000;

// En mémoire : chaque instance serveur a son propre compteur, remis à zéro au
// redémarrage. Freine les abus simples ; une limite stricte se règle chez
// l’hébergeur (pare-feu) ou avec un stockage partagé.
const windows = new Map<string, Window>();

function hit(key: string, max: number, ms: number, now: number): number {
  let w = windows.get(key);
  if (!w || w.resetAt <= now) {
    w = { count: 0, resetAt: now + ms };
    windows.set(key, w);
  }
  w.count++;
  return w.count > max ? Math.ceil((w.resetAt - now) / 1000) : 0;
}

/** Compte une requête. Renvoie 0 si elle passe, sinon les secondes à attendre. */
export function checkRateLimit(visitor: string, now = Date.now()): number {
  if (windows.size > MAX_KEYS) {
    for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
    // Toujours plein : on refuse les nouveaux visiteurs plutôt que de saturer la mémoire
    if (windows.size > MAX_KEYS && !windows.has(`minute:${visitor}`)) return 60;
  }
  for (const r of RULES) {
    const wait = hit(`${r.name}:${visitor}`, r.max, r.ms, now);
    if (wait) return wait;
  }
  return hit("global", GLOBAL_PER_DAY, DAY, now);
}
