# Darfiamane

Site public (FR, AR, EN), Darfiamane Operations (CRM), espaces client et candidat, assistant WhatsApp.
Next.js 16, TypeScript strict, Tailwind CSS 4, PostgreSQL.

## Démarrer

```bash
npm install
cp .env.example .env.local     # renseigner DATABASE_URL
npm run db:migrate             # crée ou met à jour les tables, sans risque de le relancer
npm run admin:create -- "Nom" email@exemple.com   # affiche un lien à usage unique
npm run dev
```

Sur Vercel, chaque mise en ligne applique `db/schema.sql` automatiquement dès que `POSTGRES_URL` ou `DATABASE_URL` existe.
Sans base, le site public fonctionne et les formulaires proposent l'envoi par WhatsApp.

## Où modifier quoi

| Sujet | Fichier |
| --- | --- |
| Domaine, téléphone, raison sociale, autorisation, CNDP | `src/config.ts` |
| Activer les gouvernantes | `src/config.ts`, `features.gouvernantes` |
| Textes du site | `src/content/ui.ts`, `services.ts`, `cities.ts` |
| Titres et descriptions Google | `src/content/meta.ts` |
| Pages ville et métier | `src/content/city-details/` |
| Articles du Journal et leurs sources | `src/content/journal*.ts`, `sources.ts` |
| Mesure d'audience (facultative) | `NEXT_PUBLIC_ANALYTICS_SRC`, `src/lib/track.ts` |
| Questions du Personal Match | `src/content/questions.ts` |
| Rôles et droits | `src/lib/permissions.ts` |
| Rapprochement demandes et candidats | `src/lib/matching.ts` |
| Couleurs, typographie, composants | `src/app/globals.css` |

## Avant de publier

```bash
npm run typecheck && npm test && npm run build && npm run seo:audit
```

Le référencement est documenté dans `docs/seo/` : état des lieux, mots-clés, langues, technique, plan local et feuille de route.

## WhatsApp Business Platform

Webhook : `https://<domaine>/api/whatsapp/webhook`, événement `messages`. Renseigner les quatre variables `WHATSAPP_*`.
L'assistant répond seulement aux conversations ouvertes par la personne et passe la main à un conseiller sur demande.

## Sécurité

- Mots de passe : scrypt. Sessions et liens d'accès : seul le hachage est stocké.
- RLS activé sans politique : l'API publique de Supabase ne lit aucune table.
- Dossiers Privilege filtrés dans chaque requête et consultations tracées. Journal d'audit en ajout seul.
- Documents stockés en base, servis après contrôle des droits.
