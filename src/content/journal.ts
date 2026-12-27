import type { City, Locale, Service } from "@/lib/domain";
import { MORE_FR } from "./journal-fr";
import { MORE_INTL } from "./journal-intl";
import { SRC } from "./sources";
/** links : liens internes placés sous un paragraphe, [texte, chemin sans la langue]. */
export type Block = { h?: string; p?: string; ul?: string[]; links?: [string, string][] };
export type Source = { name: string; url: string };
/** updated : seulement quand le texte change vraiment. group : même valeur pour un article et sa traduction. metaTitle/metaDesc : si le titre visible ne convient pas à Google. */
export type Article = { slug: string; locale: Locale; category: string; title: string; excerpt: string; date: string; updated?: string; service?: Service; city?: City; group?: string; metaTitle?: string; metaDesc?: string; sources?: Source[]; blocks: Block[]; draft?: string };

/** Articles d'origine. Les suivants se rédigent dans Operations > Journal. `draft` empêche la publication. */
const FIRST: Article[] = [
  { slug: "comment-choisir-une-nounou-au-maroc", locale: "fr", category: "Garde d’enfants", title: "Comment choisir une nounou au Maroc ?", date: "2026-12-26", service: "nounou", updated: "2026-12-27", group: "choisir-nounou", metaDesc: "Décrire une vraie journée, fixer trois critères, appeler les références, organiser une rencontre : la méthode pour choisir une nounou au Maroc sereinement.",
    excerpt: "Avant de chercher un prénom, décrivez une journée. C’est elle qui vous dira quelle nounou il vous faut.",
    blocks: [
      { p: "La plupart des recherches commencent par un numéro de téléphone transmis par une amie. C’est une bonne source, mais un mauvais point de départ : la nounou qui convenait à ses jumeaux de six ans n’est pas forcément celle de votre bébé de quatre mois." },
      { h: "Écrivez une journée réelle", p: "Prenez un mardi ordinaire et notez-le heure par heure : réveil, départ, sieste, sortie d’école, bain, dîner, votre retour. Vous verrez apparaître les moments où il faut une personne, et ceux où deux tâches se chevauchent." },
      { h: "Fixez vos critères indispensables", p: "Trois suffisent. Au-delà, vous éliminerez des personnes excellentes pour des détails.", ul: ["Une expérience avec l’âge de votre enfant", "Une disponibilité qui couvre vos horaires réels, trajets compris", "Une référence que l’on peut joindre"] },
      { h: "Vérifiez les références avec de vraies questions", p: "« Est-elle bien ? » amène toujours la même réponse. Demandez plutôt : que faisait-elle quand votre enfant refusait de manger ? Pourquoi la mission s’est-elle terminée ? La reprendriez-vous demain ?" },
      { h: "Organisez une rencontre avec l’enfant", p: "Une heure à la maison en dit davantage qu’un long entretien. Observez si elle se met à hauteur de l’enfant, si elle pose des questions, si elle remarque les dangers de la pièce." },
      { h: "Commencez progressivement", p: "Prévoyez quelques jours en votre présence. Montrez les gestes, les numéros d’urgence, les allergies, les règles. Écrivez-les : tout le monde oublie la moitié de ce qu’on lui dit le premier jour.", links: [["Les questions à poser en entretien", "/journal/questions-entretien-nounou"], ["Nounou ou baby-sitter ?", "/journal/nounou-ou-baby-sitter"]] },
    ] },
  { slug: "questions-entretien-nounou", locale: "fr", category: "Garde d’enfants", title: "Les questions à poser lors d’un entretien avec une nounou", date: "2026-12-26", service: "nounou", metaTitle: "Entretien avec une nounou : les questions à poser", metaDesc: "Expérience, sécurité, organisation : douze questions concrètes à poser à une nounou en entretien, et quatre sujets à laisser de côté par respect et par principe.",
    excerpt: "Douze questions concrètes, et quatre que l’on ne pose pas.",
    blocks: [
      { p: "Un entretien réussi ressemble à une conversation. Préparez vos questions, puis laissez parler. Les exemples comptent plus que les qualités annoncées." },
      { h: "Sur l’expérience", ul: ["Quel âge avaient les enfants que vous gardiez ?", "Décrivez-moi une journée dans votre dernière famille.", "Quel moment était le plus difficile ? Que faisiez-vous ?", "Pourquoi cette mission s’est-elle terminée ?"] },
      { h: "Sur la sécurité", ul: ["Un enfant de deux ans s’étouffe en mangeant. Que faites-vous d’abord ?", "Il a de la fièvre et vous n’arrivez pas à me joindre. Que faites-vous ?", "Avez-vous suivi une formation aux premiers secours ?", "Comment utilisez-vous votre téléphone pendant la garde ?"] },
      { h: "Sur l’organisation", ul: ["Combien de temps vous faut-il pour venir jusqu’ici ?", "Quels jours ne pouvez-vous pas travailler ?", "Quelles tâches acceptez-vous en plus de la garde, et lesquelles non ?", "Qu’attendez-vous de nous ?"] },
      { h: "Ce que l’on ne demande pas", p: "La religion, les projets de grossesse, l’état de santé intime, l’origine de la famille. Ces questions n’apprennent rien sur la capacité à garder un enfant et n’ont pas leur place dans un entretien." },
      { h: "Après l’entretien", p: "Notez vos impressions le jour même, avec la même grille pour chaque personne. Prévenez aussi celles que vous ne retenez pas : c’est une marque de respect, et le monde est petit." },
    ] },
  { slug: "organiser-le-personnel-d-une-villa", locale: "fr", category: "Résidences privées", title: "Comment organiser le personnel d’une villa ?", date: "2026-12-26", service: "menage", metaDesc: "Zones, présence régulière ou ponctuelle, une seule voix, carnet de maison et temps de repos : comment organiser le personnel d’une villa sans malentendus.",
    excerpt: "Une villa ne manque pas toujours de personnel. Elle manque souvent d’un planning.",
    blocks: [
      { p: "Quand trois personnes travaillent dans la même maison, les difficultés viennent rarement des compétences. Elles viennent des zones grises : qui ferme les volets, qui commande le gaz, qui prévient lorsque le jardinier ne vient pas." },
      { h: "Dessinez la maison par zones", p: "Réception, chambres, cuisine, linge, extérieurs. Attribuez à chaque zone un responsable et une fréquence. Un tableau d’une page affiché en cuisine vaut mieux qu’un long document que personne ne lit." },
      { h: "Séparez le permanent du ponctuel", p: "L’entretien quotidien et le jardin demandent une présence régulière. Les réceptions, les grands nettoyages et les arrivées d’invités relèvent d’un renfort. Mélanger les deux épuise l’équipe." },
      { h: "Désignez une seule voix", p: "Les consignes doivent venir d’une personne : vous, votre conjoint ou un membre du personnel qui en a l’expérience. Des ordres contradictoires sont la première cause de départ." },
      { h: "Tenez un carnet de maison", ul: ["Les contacts utiles : plombier, piscine, syndic, urgences", "Les matières fragiles et les produits à ne pas employer", "Les codes, clés et personnes autorisées à entrer", "Le calendrier des entretiens annuels"] },
      { h: "Protégez les temps de repos", p: "Une équipe logée sur place n’est pas disponible en permanence. Écrivez les heures de travail et les jours de repos, puis respectez-les vous-même." },
    ] },
  { slug: "definir-les-missions-d-une-femme-de-menage", group: "missions-menage", locale: "fr", category: "Organisation du foyer", title: "Comment définir les missions d’une femme de ménage ?", date: "2026-12-26", service: "menage", metaTitle: "Définir les missions d’une femme de ménage", metaDesc: "Tâches par fréquence, temps réel, exclusions et bilan après un mois : comment écrire en une demi-page les missions d’une femme de ménage, avec des exemples.",
    excerpt: "« Faire le ménage » n’est pas une mission. Voici comment l’écrire en une demi-page.",
    blocks: [
      { p: "Une description claire évite deux déceptions : celle de la famille qui trouve que ce n’est pas assez, et celle de la personne qui découvre chaque semaine une tâche nouvelle." },
      { h: "Classez par fréquence", ul: ["Chaque jour : cuisine, salles d’eau, lits, sols des pièces de vie", "Chaque semaine : draps, repassage, poussière en hauteur, réfrigérateur", "Chaque mois : vitres, intérieur des placards, terrasses", "Selon la saison : tapis, rideaux, rangement des vêtements"] },
      { h: "Estimez le temps, puis ajoutez de la marge", p: "Faites vous-même une pièce, montre en main. Le résultat surprend souvent. Le repassage, en particulier, est presque toujours sous-estimé." },
      { h: "Précisez ce qui est exclu", p: "Garde d’enfants, courses, repas, animaux : si ces tâches ne sont pas prévues, dites-le. Si elles le sont, comptez-les dans les heures." },
      { h: "Montrez une fois", p: "Pliage des serviettes, sens du parquet, objets à ne pas déplacer. Une visite commentée le premier jour vaut mieux que dix remarques ensuite." },
      { h: "Faites le point après un mois", p: "Un quart d’heure, assis, avec la liste. Ce qui fonctionne, ce qui prend trop de temps, ce qu’il faut ajuster." },
    ] },
  { slug: "recruter-un-chauffeur-prive", locale: "fr", category: "Recrutement", title: "Comment recruter un chauffeur privé ?", date: "2026-12-26", service: "chauffeur", updated: "2026-12-27", metaDesc: "Amplitude, permis, assurance, essai sur votre propre trajet, enfants à bord et confidentialité : les étapes pour recruter un chauffeur privé au Maroc.",
    excerpt: "Vingt minutes sur la route vous en diront plus qu’une heure au salon.",
    blocks: [
      { p: "Un chauffeur porte une double responsabilité : la sécurité de ceux qu’il conduit, et la discrétion sur ce qu’il entend. Les deux se vérifient." },
      { h: "Définissez l’amplitude avant le salaire", p: "Un trajet à 7 h et un autre à 21 h font une très longue journée, même avec deux heures de conduite. Notez les heures de début, de fin et de pause d’une semaine complète." },
      { h: "Vérifiez les documents", ul: ["Permis en cours de validité, dans la bonne catégorie", "Expérience déclarée et anciens employeurs joignables", "Votre assurance : le conducteur doit être couvert, demandez une confirmation écrite à votre assureur"] },
      { h: "Faites un essai sur votre propre trajet", p: "Prenez l’itinéraire de l’école ou du bureau à l’heure habituelle. Observez les distances, l’usage du téléphone, la réaction à un conducteur agressif, la manière de se garer." },
      { h: "Avec des enfants", p: "Sièges adaptés, ceintures, règle de remise à un adulte désigné : écrivez ces consignes et demandez au candidat de les reformuler." },
      { h: "La confidentialité", p: "Expliquez ce qui ne doit pas être répété : déplacements, conversations, visiteurs. Un engagement écrit clarifie les choses pour les deux parties.", links: [["Le salaire d’un chauffeur privé", "/journal/salaire-chauffeur-prive-maroc"], ["Vérifier les références", "/journal/verifier-les-references-personnel-de-maison"]] },
    ] },
  { slug: "personnel-loge-ou-non-loge", locale: "fr", category: "Personnel de maison", title: "Femme de ménage couchante ou non couchante : que choisir ?", metaTitle: "Femme de ménage couchante ou non : que choisir ?", date: "2026-12-26", updated: "2026-12-27", service: "menage", metaDesc: "Logement, horaires, intimité, repos : comment choisir entre une femme de ménage couchante et une personne qui rentre chez elle, et ce qu’il faut écrire.",
    excerpt: "Loger une personne facilite les horaires. Cela change aussi votre maison, et sa vie.",
    blocks: [
      { p: "Au Maroc, on dit « couchante » pour une personne logée sur place et « non couchante » pour celle qui rentre chez elle le soir. La question se pose souvent pour des raisons pratiques : départ très tôt, enfant en bas âge, maison éloignée. La réponse dépend moins de votre budget que de la place que vous pouvez offrir." },
      { h: "Quand le logement a du sens", ul: ["La maison est loin des transports", "Les horaires commencent très tôt ou finissent tard", "Vous disposez d’une vraie chambre, avec une porte qui ferme"] },
      { h: "Quand il vaut mieux l’éviter", ul: ["L’espace proposé est un passage ou une buanderie", "Vous avez besoin d’intimité le soir", "Vous attendez une disponibilité permanente"] },
      { h: "Ce qu’il faut offrir", p: "Une chambre fermée et aérée, un accès à une salle d’eau, des repas corrects, une connexion pour joindre sa famille. Ce sont des conditions de base, pas des faveurs." },
      { h: "Ce qu’il faut écrire", p: "Heures de travail, pauses, jour de repos, visites, usage du téléphone, départs en congé. Le fait de dormir sur place ne transforme pas la nuit en temps de travail." },
      { h: "L’option intermédiaire", p: "Un transport pris en charge ou des horaires décalés d’une heure règlent parfois la question sans changer l’organisation de la maison." },
    ] },
  { slug: "combien-coute-une-femme-de-menage-au-maroc", locale: "fr", category: "Budget", title: "Combien coûte une femme de ménage au Maroc ?", date: "2026-12-26", service: "menage", updated: "2026-12-27", metaTitle: "Prix d’une femme de ménage au Maroc : repères", metaDesc: "Ordres de grandeur publiés, raisons des écarts et calcul en trois étapes : combien coûte une femme de ménage au Maroc, à l’heure, à la demi-journée ou au mois.",
    excerpt: "Les montants affichés varient du simple au double. Voici pourquoi, et comment calculer le vôtre.",
    blocks: [
      { p: "Le salaire dépend de la ville, des heures, des tâches et de l’expérience. Les chiffres ci-dessous sont des ordres de grandeur relevés en décembre 2026 sur des sites marocains du secteur. Ce ne sont pas les tarifs de Darfiamane : nos conditions vous sont remises par écrit avant tout engagement." },
      { h: "Les ordres de grandeur à Casablanca", ul: ["À temps plein, non logée : d’environ 2 500 à 5 500 DH par mois selon les sources", "À la demi-journée, par une société de ménage : environ 180 à 250 DH", "Dans une ville moyenne : souvent moins qu’à Casablanca"] },
      { h: "Pourquoi de tels écarts", p: "Les annonces ne parlent pas de la même chose. Certaines donnent le salaire versé à la personne, d’autres le prix facturé par une société. Certaines comptent 44 heures, d’autres une présence logée. Avant de comparer deux montants, demandez ce qu’ils comprennent." },
      { h: "Ce qui fait monter le budget", ul: ["La cuisine ou la garde d’enfants ajoutée au ménage", "Une grande surface, beaucoup de repassage", "Un trajet long ou des horaires décalés", "Une expérience en villa ou en résidence avec réception"] },
      { h: "Votre ville", p: "Les écarts entre quartiers comptent autant que les écarts entre villes. Nous avons détaillé les repères de Casablanca et de Rabat séparément.", links: [["Le tarif à Casablanca", "/journal/tarif-femme-de-menage-casablanca"], ["Le coût à Rabat", "/journal/cout-femme-de-menage-rabat"]] },
      { h: "Calculez votre besoin en trois étapes", p: "Comptez d’abord les heures réelles de chaque tâche sur une semaine. Ajoutez ensuite le transport, les repas et les cotisations sociales. Gardez enfin une marge pour les congés et les grands nettoyages. Vous obtenez un coût annuel, plus juste qu’un salaire mensuel isolé." },
      { h: "Un minimum légal existe", p: "Le travail domestique est encadré par la loi 19-12, qui prévoit un salaire plancher et un contrat écrit. Le montant évolue : vérifiez celui en vigueur auprès de l’inspection du travail avant de fixer une rémunération." },
      { h: "Le salaire trop bas coûte cher", p: "Une personne qui trouve mieux ailleurs part au bout de quelques semaines, et la recherche recommence. Une rémunération correcte, versée à date fixe, reste le premier moyen de garder quelqu’un de bien." },
    ], sources: [SRC.allozain, SRC.adom, SRC.chrono, SRC.law] },
  { slug: "salaire-nounou-maroc", locale: "fr", category: "Budget", title: "Quel salaire pour une nounou au Maroc ?", date: "2026-12-26", service: "nounou", updated: "2026-12-27", metaTitle: "Salaire d’une nounou au Maroc : les repères 2026", metaDesc: "Repères mensuels publiés, logée ou non, langues, expérience et frais à prévoir : comment fixer un salaire juste pour une nounou au Maroc, à Casablanca ou ailleurs.",
    excerpt: "L’âge de l’enfant, les langues et les heures comptent davantage que la ville.",
    blocks: [
      { p: "Il n’existe pas de tarif unique. Les montants cités ici ont été relevés en décembre 2026 sur des sites marocains spécialisés et servent de repère. Ils ne constituent pas une offre de Darfiamane." },
      { h: "Des repères mensuels", ul: ["Garde pendant les heures de travail : environ 2 000 à 3 000 DH", "Temps plein, non logée : environ 2 500 à 4 000 DH", "Logée sur place : environ 3 500 à 5 000 DH"] },
      { h: "Un second repère, plus élevé", p: "La plateforme NounouDada a publié une médiane de 4 500 DH par mois pour un temps plein parmi ses propres profils, avec le même niveau à Casablanca et à Marrakech. Une nounou sur dix y demande moins de 3 250 DH, une sur dix plus de 7 250 DH. Les deux séries ne mesurent pas la même chose : des annonces d’un côté, des salaires demandés de l’autre. Prenez-les comme un cadre de discussion." },
      { h: "Ce qui justifie un salaire plus élevé", ul: ["Une expérience confirmée avec les nourrissons", "Une deuxième ou une troisième langue parlée avec l’enfant", "Une formation à la petite enfance ou aux premiers secours", "Plusieurs enfants d’âges différents"] },
      { h: "Logée ne veut pas dire disponible jour et nuit", p: "Une nounou qui dort chez vous a des heures de travail, des pauses et un jour de repos. Si vous attendez des réveils nocturnes réguliers, dites-le dès l’entretien et comptez ces heures." },
      { h: "Prévoyez le reste", p: "Transport, repas, cotisations sociales, congés et jours fériés s’ajoutent au salaire. Écrivez qui prend en charge quoi, avant le premier jour." },
      { h: "Parlez d’argent tôt", p: "Annoncez une fourchette au premier échange. Vous évitez une rencontre inutile et la personne sait que vous êtes sérieux. La loi 19-12 prévoit aussi un salaire minimum : l’inspection du travail vous indiquera le montant en vigueur." },
    ], sources: [SRC.nounoudada, SRC.nounoudadaCities, SRC.law] },
  { slug: "vacances-scolaires-maroc-2026-2027", locale: "fr", category: "Vie au Maroc", title: "Vacances scolaires 2027 au Maroc : dates et garde des enfants", date: "2026-12-26", service: "nounou", metaTitle: "Vacances scolaires 2027 au Maroc : les dates", metaDesc: "Dates des vacances scolaires 2027 au Maroc, école marocaine et mission française, jours fériés, et conseils pour organiser la garde de vos enfants.",
    excerpt: "Prochaines vacances : du dimanche 24 au dimanche 31 janvier 2027. Voici les dates suivantes, et comment organiser la garde.",
    blocks: [
      { h: "École marocaine, publique et privée", p: "Ces dates suivent la décision ministérielle du 3 juillet 2026 sur l’année scolaire 2026-2027, telle que la presse et les sites éducatifs l’ont publiée.", ul: ["Vacances de mi-année : du 24 au 31 janvier 2027, reprise le lundi 1er février", "Troisième période : du 21 au 28 mars 2027, reprise le lundi 29 mars", "Quatrième période : du 9 au 16 mai 2027, reprise le lundi 17 mai", "Déjà passées : 18 au 25 octobre et 6 au 13 décembre 2026"] },
      { h: "Mission française", p: "Le calendrier diffère. Vérifiez toujours celui que publie l’établissement de votre enfant.", ul: ["Fin d’année : du 19 décembre 2026 au 4 janvier 2027", "Hiver : du 20 février au 8 mars 2027", "Printemps : du 24 avril au 10 mai 2027"] },
      { h: "Jours fériés à date fixe", ul: ["Vendredi 1er janvier : Nouvel An", "Lundi 11 janvier : Manifeste de l’Indépendance", "Jeudi 14 janvier : Nouvel An amazigh", "Samedi 1er mai : fête du Travail"] },
      { h: "Ramadan et fêtes religieuses", p: "Les dates de l’Aïd al-Fitr et de l’Aïd al-Adha dépendent de l’observation de la lune et sont confirmées peu avant. Gardez une marge dans l’organisation, surtout si votre nounou rejoint sa famille dans une autre ville." },
      { h: "Deux enfants, deux calendriers", p: "Un enfant dans une école marocaine et l’autre à la mission n’ont presque aucune semaine en commun. Reportez les deux calendriers sur une même feuille : vous verrez tout de suite les jours où il faut une personne toute la journée, et non plus seulement après l’école." },
      { h: "Organiser la garde", ul: ["Un mois avant : annoncez les dates et les horaires élargis à votre nounou", "Trois semaines avant : cherchez un renfort si les journées dépassent ses heures habituelles", "Une semaine avant : préparez les sorties, les repas et les numéros utiles", "Convenez à l’avance de la rémunération des heures supplémentaires"] },
      { h: "Pendant les vacances, votre nounou aussi se repose", p: "Fixez ses congés en début d’année, en même temps que le calendrier scolaire. C’est la meilleure façon d’éviter une absence au mauvais moment." },
    ] },
  { slug: "tarif-femme-de-menage-casablanca", group: "tarif-casablanca", locale: "fr", category: "Budget", title: "Tarif d’une femme de ménage à Casablanca : heure, jour, mois", date: "2026-12-26", service: "menage", city: "casablanca", updated: "2026-12-27", metaTitle: "Tarif d’une femme de ménage à Casablanca", metaDesc: "Prix à l’heure, à la demi-journée, à la journée et au mois : les repères pour une femme de ménage à Casablanca, avec un exemple de calcul pour 120 m².",
    excerpt: "De 25 à 100 DH de l’heure : l’écart s’explique par ce que le prix comprend.",
    blocks: [
      { p: "Ces repères ont été relevés en décembre 2026 sur des sites marocains de ménage et d’emploi à domicile. Ils décrivent le marché. Ce ne sont pas les tarifs de Darfiamane, qui vous sont remis par écrit avant tout engagement." },
      { h: "À l’heure", ul: ["Emploi direct : environ 25 à 60 DH", "Par une société ou une plateforme : environ 55 à 100 DH"] },
      { h: "À la demi-journée ou à la journée", ul: ["Ménage courant de 4 heures : environ 180 à 250 DH", "Grand ménage à la journée, par une société : jusqu’à environ 960 DH"] },
      { h: "Au mois", ul: ["Deux à trois jours par semaine : environ 1 500 à 2 500 DH", "Temps plein, non logée : environ 2 500 à 5 500 DH"] },
      { h: "Employer directement ou passer par une société", p: "En emploi direct, vous versez un salaire et vous êtes l’employeur : contrat, cotisations, congés. Une société facture plus cher parce qu’elle porte ces charges, le remplacement et parfois le matériel. Pour une présence de plusieurs jours par semaine, l’emploi direct est souvent plus stable." },
      { h: "Ce qui change le prix d’un quartier à l’autre", p: "Le trajet compte autant que l’adresse. Une maison à Bouskoura ou Dar Bouazza, mal desservie tôt le matin, demande un transport ou un logement. Un appartement près d’une ligne de tramway trouve plus facilement quelqu’un, à salaire égal." },
      { h: "Cherchez-vous quelqu’un en ce moment ?", p: "Notre page consacrée à Casablanca explique comment nous préparons la recherche, quartier par quartier.", links: [["Trouver une femme de ménage à Casablanca", "/casablanca/femme-de-menage"], ["Couchante ou non couchante ?", "/journal/personnel-loge-ou-non-loge"]] },
      { h: "Un exemple de calcul", p: "Pour un appartement de 120 m², comptez deux demi-journées par semaine, soit environ 35 heures par mois. À 45 DH de l’heure, cela représente près de 1 575 DH, avant le transport et les cotisations. Faites le même calcul avec vos propres heures." },
      { h: "Méfiez-vous d’un prix trop bas", p: "Un montant très inférieur au marché cache souvent des heures non comptées ou une absence de déclaration. La loi 19-12 fixe un salaire minimum : l’inspection du travail vous donnera le montant en vigueur." },
    ], sources: [SRC.allozain, SRC.adom, SRC.chrono, SRC.law] },
  { slug: "prix-jardinier-maroc", locale: "fr", category: "Budget", title: "Quel est le prix d’un jardinier au Maroc ?", date: "2026-12-26", service: "jardin", updated: "2026-12-27", metaTitle: "Prix d’un jardinier au Maroc : passage ou mois", metaDesc: "Au passage, au forfait ou au mois : les prix publiés pour un jardinier au Maroc, ce qui les fait varier et ce qu’il faut écrire avant de commencer.",
    excerpt: "Au passage, au forfait ou au mois : trois façons de payer, et des résultats très différents.",
    blocks: [
      { p: "Les montants ci-dessous viennent de sites marocains consultés en décembre 2026. Ils varient beaucoup d’une source à l’autre et servent de repères, pas de devis Darfiamane." },
      { h: "Au passage", ul: ["Petit jardin, jusqu’à 100 m² : environ 200 à 400 DH", "Demi-journée dans un jardin moyen : environ 300 à 700 DH", "Remise en état d’un jardin négligé : de 800 à plus de 3 000 DH"] },
      { h: "Au mois", ul: ["Deux passages par mois, villa jusqu’à 300 m² : environ 700 à 1 500 DH", "Deux demi-journées par semaine à Marrakech : environ 1 500 à 3 000 DH", "Temps plein à Marrakech : environ 2 800 à 4 500 DH"] },
      { h: "Ce qui fait varier le prix", ul: ["La surface de pelouse, bien plus que celle du terrain", "Les outils : les vôtres ou les siens", "L’évacuation des déchets verts", "L’arrosage : manuel, automatique ou en panne", "Les palmiers et les grands arbres, réservés à un spécialiste équipé"] },
      { h: "Combien de passages faut-il ?", p: "Une pelouse demande une tonte par semaine au printemps, un peu moins en hiver. Un jardin sec d’oliviers, de lavandes et de cactées se contente de deux visites par mois. Réduire la pelouse est souvent la première économie, en eau comme en heures." },
      { h: "Ce qu’il faut écrire dans l’accord", ul: ["Les jours et la durée de chaque passage", "Les tâches incluses, et celles facturées à part", "Qui achète les plantes, les produits et le carburant", "Qui surveille l’arrosage en votre absence"] },
      { h: "Au passage ou régulier ?", p: "Pour une taille annuelle, payez au passage. Pour une villa avec pelouse et arrosage automatique, la même personne chaque semaine coûte rarement plus cher : elle repère la fuite avant la facture d’eau." },
    ], sources: [SRC.adomGarden, SRC.ajs] },
  { slug: "responsabilites-emploi-domestique-maroc", locale: "fr", category: "Vie au Maroc", title: "Comprendre les responsabilités liées à l’emploi domestique au Maroc", date: "2026-12-26",
    draft: "À faire relire par un juriste avant publication. Source : loi 19-12, texte publié par le ministère de la Justice (adala.justice.gov.ma).",
    excerpt: "Contrat, temps de travail, repos, congés : les grands principes de la loi 19-12.",
    blocks: [
      { p: "La loi 19-12 fixe les conditions de travail et d’emploi des travailleuses et travailleurs domestiques au Maroc." },
      { h: "Un contrat écrit", p: "L’article 3 prévoit un contrat établi en trois exemplaires, dont l’un est déposé auprès de l’inspection du travail." },
      { h: "Le temps de travail et le repos", ul: ["48 heures par semaine au maximum pour un adulte (article 13)", "Au moins 24 heures de repos continu par semaine (article 14)", "Au moins un jour et demi de congé payé par mois, après six mois de service continu (article 16)"] },
      { h: "Le salaire", p: "L’article 19 fixe un plancher en espèces de 60 % du salaire minimum légal. La nourriture et le logement ne comptent pas dans ce montant." },
      { h: "Le recours à une agence", p: "L’article 4 réserve l’intermédiation rémunérée aux agences de recrutement privées autorisées. Elle est interdite aux personnes physiques." },
    ] },
];
export const ARTICLES: Article[] = [...FIRST, ...MORE_FR, ...MORE_INTL];
export const categories = (l: Locale) => [...new Set(ARTICLES.filter((a) => a.locale === l && !a.draft).map((a) => a.category))];
export const minutes = (b: Block[]) => Math.max(2, Math.round(b.map((x) => [x.h, x.p, ...(x.ul ?? [])].join(" ")).join(" ").split(/\s+/).length / 190));
/** Format simple pour les articles du back-office : « ## » pour un titre, « - » pour une liste, ligne vide entre paragraphes. */
export function parseBody(src: string): Block[] {
  return src.replace(/\r/g, "").split(/\n{2,}/).map((c) => c.trim()).filter(Boolean).map((c) => {
    if (c.startsWith("## ")) { const [h, ...rest] = c.split("\n"); const p = rest.join(" ").trim(); return { h: h.slice(3).trim(), ...(p ? { p } : {}) }; }
    if (c.split("\n").every((l) => l.startsWith("- "))) return { ul: c.split("\n").map((l) => l.slice(2).trim()) };
    return { p: c.replace(/\n/g, " ") };
  });
}
