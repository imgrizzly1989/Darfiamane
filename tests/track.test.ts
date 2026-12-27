import assert from "node:assert/strict";
import { test } from "node:test";
import { analyticsSrc, clean, context } from "@/lib/track";
test("rien n'est chargé sans réglage, ni depuis un autre domaine", () => { assert.equal(analyticsSrc(undefined), null); assert.equal(analyticsSrc(""), null); assert.equal(analyticsSrc("https://ailleurs.example/a.js"), null); assert.equal(analyticsSrc("//ailleurs.example/a.js"), null); assert.equal(analyticsSrc("/abc123/script.js"), "/abc123/script.js"); });
test("seules les valeurs prévues partent : jamais un nom, un numéro ou un message", () => {
  assert.deepEqual(clean({ service: "nounou", city: "casablanca", language: "fr", position: "accroche", form: "client", reason: "champs" }), { service: "nounou", city: "casablanca", language: "fr", position: "accroche", form: "client", reason: "champs" });
  assert.deepEqual(clean({ service: "Amina", city: "0612345678", position: "a@b.ma", name: "Amina", phone: "0612345678" } as never), {});
});
test("la ville et le métier se lisent dans l'adresse", () => { assert.deepEqual(context("/fr/casablanca/femme-de-menage"), { city: "casablanca", service: "menage" }); assert.deepEqual(context("/ar/services/nanny"), { city: "", service: "nounou" }); assert.deepEqual(context("/fr/journal/x"), { city: "", service: "" }); });
