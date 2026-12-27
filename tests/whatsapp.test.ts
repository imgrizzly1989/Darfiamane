import assert from "node:assert/strict";
import { test } from "node:test";
import { CITIES, LOCALES, SERVICES } from "@/lib/domain";
import { waLink, waMessage } from "@/lib/wa";
import { detectLang, readCity, readService, wantsHuman } from "@/lib/whatsapp";

test("message naturel en français", () => assert.equal(waMessage("fr", "casablanca", "nounou"), "Bonjour Darfiamane, je souhaite trouver une nounou à Casablanca. Pouvez-vous m’accompagner dans ma recherche ?"));
test("l'assistant lit la ville, le métier et la langue de chaque message prérempli", () => {
  for (const l of LOCALES) for (const c of CITIES) for (const s of SERVICES) { const m = waMessage(l, c, s); assert.equal(readCity(m), c, m); assert.equal(readService(m), s, m); assert.equal(detectLang(m), l, m); assert.ok(!wantsHuman(m), `transmis à un conseiller par erreur : ${m}`); }
});
test("un message incomplet ne devine rien", () => { for (const l of LOCALES) { const m = waMessage(l); assert.equal(readCity(m), undefined, m); assert.equal(readService(m), undefined, m); assert.equal(detectLang(m), l, m); assert.ok(!wantsHuman(m), m); } });
test("le lien pointe vers le numéro de l'agence", () => assert.match(waLink("Bonjour & merci"), /^https:\/\/wa\.me\/212693607482\?text=Bonjour%20%26%20merci$/));
