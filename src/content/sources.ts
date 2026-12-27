import type { Source } from "./journal";
/** Sources consultées en décembre 2026. Une source n'est citée que sous un article qui reprend ses chiffres ou ses règles. */
export const SRC = {
  law: { name: "Loi 19-12, texte officiel (ministère de la Justice)", url: "https://adala.justice.gov.ma/api/uploads/2024/03/01/Conditions%20de%20travail%20et%20d'mploi%20des%20travailleuses%20et%20travail-1709304131036.pdf" },
  lawEn: { name: "Law 19-12, official text in French (Ministry of Justice)", url: "https://adala.justice.gov.ma/api/uploads/2024/03/01/Conditions%20de%20travail%20et%20d'mploi%20des%20travailleuses%20et%20travail-1709304131036.pdf" },
  lawAr: { name: "القانون رقم 19.12، النص الرسمي بالفرنسية (وزارة العدل)", url: "https://adala.justice.gov.ma/api/uploads/2024/03/01/Conditions%20de%20travail%20et%20d'mploi%20des%20travailleuses%20et%20travail-1709304131036.pdf" },
  cnss: { name: "Médias24 : déclarer un employé de maison à la CNSS", url: "https://medias24.com/2020/11/03/declaration-des-employes-de-maison-a-la-cnss-voici-la-procedure-a-suivre/" },
  smig: { name: "Médias24 : SMIG et SMAG, revalorisation de 2026", url: "https://medias24.com/2025/12/18/smig-et-smag-feu-vert-du-gouvernement-pour-la-seconde-tranche-de-la-revalorisation-prevue-en-2026-1598927/" },
  allozain: { name: "Allozain : coût d’une femme de ménage au Maroc", url: "https://www.allozain.com/combien-coute-en-moyenne-une-femme-de-menage-au-maroc/" },
  adom: { name: "Adom : combien coûte une femme de ménage", url: "https://www.adom.ma/mag-adom/combien-coute-femme-de-menage/" },
  chrono: { name: "Chronomenage : tarifs affichés", url: "https://chronomenage.com/tarifs" },
  chronoCook: { name: "Chronomenage : cuisinière à domicile", url: "https://chronomenage.com/services/cuisiniere-a-domicile" },
  openshores: { name: "Openshores : coût de la vie à Rabat", url: "https://www.openshores.co/blog/maroc/rabat/cout-de-la-vie-a-rabat" },
  jobsquare: { name: "Jobsquare : guide du chauffeur au Maroc", url: "https://www.jobsquare.ma/blog/chauffeur-permis-b-maroc-guide-complet/" },
  wadifa: { name: "Wadifa Info : salaire d’un cuisinier dans le privé", url: "https://www.wadifa-info.com/fr/salaire-cuisinier-secteur-prive" },
  nounoudada: { name: "NounouDada : salaires demandés par les nounous", url: "https://www.instagram.com/p/DdysM5XDq7O/" },
  nounoudadaCities: { name: "NounouDada : salaires par ville", url: "https://www.instagram.com/p/Dc8b9AfiBzq/" },
  adomGarden: { name: "Adom : jardinage", url: "https://adomapp.com/services/jardinage" },
  ajs: { name: "AJS Maroc : entretien de jardin", url: "https://ajs-maroc.com/jardinage/" },
} satisfies Record<string, Source>;
