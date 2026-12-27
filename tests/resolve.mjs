/** Permet à node --test de lire les fichiers du site : alias « @/ », extension .ts implicite, et « server-only » neutralisé. Aucune dépendance. */
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve as join } from "node:path";
const SRC = join(dirname(fileURLToPath(import.meta.url)), "../src");
registerHooks({
  resolve(spec, ctx, next) {
    if (spec === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    const base = spec.startsWith("@/") ? join(SRC, spec.slice(2)) : spec.startsWith(".") && ctx.parentURL?.startsWith("file:") ? join(dirname(fileURLToPath(ctx.parentURL)), spec) : null;
    if (base && !existsSync(base) && existsSync(base + ".ts")) return next(pathToFileURL(base + ".ts").href, ctx);
    return next(base ? pathToFileURL(base).href : spec, ctx);
  },
});
