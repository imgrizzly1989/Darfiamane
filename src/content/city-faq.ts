import type { City, Service } from "@/lib/domain";
type QA = { q: string; a: string };
/** Questions posées à Google, ville par ville. Prix : repères relevés en décembre 2026 sur des sites marocains, jamais les tarifs de Darfiamane. */
const NOTE = "Ce sont des repères relevés sur des sites marocains en décembre 2026, pas nos tarifs : nos conditions vous sont remises par écrit avant tout engagement.";
const FAQ: Partial<Record<City, Partial<Record<Service, QA[]>>>> = {
  casablanca: {
    menage: [
      { q: "Quel est le prix d’une femme de ménage à Casablanca ?", a: `Pour un temps plein, les montants publiés vont d’environ 2 500 à 5 500 DH par mois selon les heures, l’expérience et les tâches. Pour une demi-journée réservée auprès d’une société, comptez autour de 220 à 250 DH. ${NOTE}` },
      { q: "Comment trouver une femme de ménage rapidement ?", a: "Donnez dès le premier message le quartier, les jours, les heures, la surface et la date de début. Une demande complète évite plusieurs allers-retours. Nous vous disons ensuite franchement si le délai est réaliste." },
      { q: "Faut-il choisir une femme de ménage couchante ou non couchante ?", a: "La formule logée se justifie surtout à Bouskoura ou Dar Bouazza, ou avec des horaires très matinaux. Elle demande une vraie chambre et des heures de repos respectées. Dans le centre, une personne qui habite près d’une ligne de tramway convient souvent mieux." },
      { q: "Quelle différence avec une société de nettoyage ?", a: "Une société envoie une équipe pour une prestation. Nous recherchons une personne pour votre foyer, que vous rencontrez et qui revient régulièrement. Pour un nettoyage de fin de chantier, la société est le bon choix." },
    ],
    nounou: [
      { q: "Combien coûte une nounou à Casablanca ?", a: `Pour un temps plein avec un nourrisson, un site spécialisé indique 2 800 à 4 500 DH par mois. L’âge des enfants, les langues et les horaires font varier ce montant. ${NOTE}` },
      { q: "Proposez-vous aussi du baby-sitting à Casablanca ?", a: "Vous pouvez demander une garde ponctuelle, en soirée ou le week-end, en choisissant « ponctuel » dans le formulaire. Précisez la date, l’heure de fin et l’âge des enfants : nous vous confirmons si une solution existe." },
      { q: "Une nounou peut-elle venir après l’école seulement ?", a: "Oui, si vous l’indiquez au départ. Ces quelques heures sont très demandées entre 16 h et 19 h : une certaine souplesse sur les jours élargit nettement le choix." },
      { q: "Comment vérifier une nounou avant de l’engager ?", a: "Appelez vous-même au moins un ancien employeur, demandez des exemples précis et prévoyez une rencontre avec l’enfant. Prévoyez ensuite quelques jours en votre présence." },
    ],
    jardin: [
      { q: "Quel est le prix d’un jardinier à Casablanca ?", a: `Un passage dans un petit jardin de villa se situe entre 250 et 700 DH, et une venue par semaine entre 1 200 et 2 500 DH par mois, selon un site du secteur. ${NOTE}` },
      { q: "Entretenez-vous les terrasses et les jardins en pots ?", a: "Oui, c’est une demande courante au centre-ville. Indiquez le nombre de bacs, l’exposition au vent et l’accès à l’eau : l’arrosage est le vrai travail d’une terrasse." },
      { q: "Peut-on demander un jardinier un jour par semaine ?", a: "Oui. Choisissez le temps partiel dans la demande et précisez la surface de pelouse. À Bouskoura ou Dar Bouazza, regrouper la demande avec un voisin facilite souvent les choses." },
    ],
    chauffeur: [
      { q: "Est-ce un service de VTC ou un chauffeur à l’année ?", a: "Nous recherchons un chauffeur personnel ou familial, qui conduit votre véhicule selon vos horaires. Pour une seule course ou un transfert vers l’aéroport, un VTC ou un taxi sera plus simple." },
      { q: "Quel est le salaire d’un chauffeur privé à Casablanca ?", a: "Il dépend de l’amplitude horaire, des déplacements hors de la ville et des langues demandées. Indiquez une semaine type et votre budget dans la demande : le conseiller vous dira s’ils sont cohérents." },
      { q: "Un chauffeur peut-il aussi faire les courses ?", a: "Oui, si c’est prévu dès le départ. Courses, contrôle technique, lavage de la voiture : listez ces tâches, car elles comptent dans son temps de travail." },
    ],
  },
  rabat: {
    menage: [
      { q: "Quel est le prix d’une femme de ménage à Rabat ?", a: `Les plateformes affichent en moyenne 55 DH de l’heure. Pour un poste mensuel dans une villa de Souissi, un site du secteur indique 2 800 à 4 500 DH. ${NOTE}` },
      { q: "Peut-on demander trois heures par semaine ?", a: "Oui, en temps partiel. Regroupez si possible ces heures sur une demi-journée : le trajet depuis Salé ou Témara compte autant que le travail lui-même." },
      { q: "Trouvez-vous des profils habitués aux familles expatriées ?", a: "Vous pouvez en faire un critère, avec la langue souhaitée. Nous vérifions alors l’expérience auprès d’anciens employeurs avant de vous présenter quelqu’un." },
    ],
    nounou: [
      { q: "Quel est le tarif d’une nounou à Rabat ?", a: `Pour un temps plein avec un bébé, un site spécialisé indique 2 500 à 4 200 DH par mois. À l’heure, une plateforme annonce 45 à 65 DH. ${NOTE}` },
      { q: "Proposez-vous aussi du baby-sitting à Rabat ?", a: "Une garde occasionnelle peut être demandée avec l’option « ponctuel ». Pour une réception ou un dîner officiel, écrivez-nous plusieurs jours avant, avec l’heure de retour prévue." },
      { q: "Combien compter pour deux enfants ?", a: "Le montant dépend surtout de l’écart d’âge. Un bébé et un enfant scolarisé demandent deux rythmes différents dans la même journée. Décrivez les deux emplois du temps pour obtenir une estimation juste." },
      { q: "Peut-on demander une nounou qui parle anglais ou français ?", a: "Oui. Précisez si la langue sert à parler avec vous ou à l’enseigner à l’enfant : le niveau attendu n’est pas le même." },
    ],
  },
  marrakech: {
    menage: [
      { q: "Quel est le prix d’une femme de ménage à Marrakech ?", a: `Une plateforme annonce une moyenne de 50 DH de l’heure, et des sociétés proposent un ménage simple à partir de 220 DH. Un poste régulier en villa se négocie au mois. ${NOTE}` },
      { q: "Peut-on trouver quelqu’un en urgence ?", a: "Parfois, mais la haute saison réduit le choix. Si des invités arrivent, écrivez-nous sur WhatsApp avec les dates exactes : nous vous dirons si c’est faisable." },
      { q: "Faites-vous le ménage de locations saisonnières ?", a: "Notre métier est la recherche de personnel pour une maison. Pour des rotations fréquentes entre voyageurs, indiquez le nombre d’arrivées par mois afin que nous évaluions si un poste régulier convient." },
    ],
    nounou: [
      { q: "Quel est le tarif d’une nounou à Marrakech ?", a: `Les sites consultés annoncent de 50 à 80 DH de l’heure. Un poste régulier se fixe plutôt au mois. ${NOTE}` },
      { q: "Proposez-vous aussi du baby-sitting à Marrakech ?", a: "Oui, sur demande : une soirée, une journée ou tout un séjour. Donnez-nous le lieu, les horaires et les langues parlées par l’enfant, et nous vous disons ce qui est possible à ces dates." },
      { q: "Peut-on réserver une nounou pour des vacances ?", a: "Vous pouvez en faire la demande en précisant l’hôtel ou la villa, les dates, l’âge des enfants et les soirées. Nous vous confirmons ensuite ce qui est possible." },
      { q: "La nounou peut-elle surveiller la piscine ?", a: "Elle peut surveiller un enfant près de l’eau, à condition de n’avoir aucune autre tâche à ce moment-là. Cela ne remplace ni une barrière, ni un maître-nageur, ni la présence d’un parent." },
    ],
    jardin: [
      { q: "Quel est le prix d’un jardinier à Marrakech ?", a: "Des sites du secteur indiquent 1 500 à 3 000 DH par mois pour deux demi-journées par semaine, et 2 800 à 4 500 DH pour un temps plein. Ce sont des repères de décembre 2026, pas nos tarifs. La surface de pelouse, le type d’arrosage, les outils fournis et la fréquence des passages déterminent le montant. Envoyez quelques photos et le nombre de mètres carrés : c’est la base d’une estimation sérieuse." },
      { q: "À quelle fréquence faire venir un jardinier ?", a: "Un jardin sec d’oliviers et de lavandes supporte deux passages par mois. Une pelouse demande souvent une visite par semaine au printemps, et un contrôle de l’arrosage rapproché en été." },
      { q: "Jardinier régulier ou paysagiste ?", a: "Le paysagiste conçoit et plante. Le jardinier entretient, semaine après semaine. Nous recherchons des jardiniers pour l’entretien de votre maison, pas pour des travaux de création." },
    ],
  },
  tanger: {
    menage: [
      { q: "Quel est le prix d’une femme de ménage à Tanger ?", a: `Un site du secteur situe la plupart des salaires entre 1 900 et 3 200 DH nets par mois. L’expérience et les langues parlées comptent. ${NOTE}` },
      { q: "Pouvez-vous préparer une maison avant l’été ?", a: "C’est une demande fréquente. Prévenez-nous dès le printemps, avec la date d’arrivée, le nombre de chambres et la personne qui détient les clés." },
      { q: "Peut-on organiser la recherche depuis l’Europe ?", a: "Oui. La demande se fait en ligne et les rencontres peuvent avoir lieu en visio. Prévoyez une journée de prise en main à votre arrivée." },
    ],
    nounou: [
      { q: "Quand chercher une nounou pour l’été à Tanger ?", a: "Au printemps. En juillet, les personnes expérimentées sont souvent déjà engagées, et vous n’aurez plus le temps d’organiser une rencontre avec l’enfant." },
      { q: "Proposez-vous aussi du baby-sitting à Tanger ?", a: "Une baby-sitter pour un mariage ou une soirée d’été se demande avec l’option « ponctuel ». Les week-ends de juillet et août partent les premiers." },
      { q: "Peut-on demander une nounou qui parle espagnol ?", a: "Oui, la langue est courante dans la région. Indiquez si l’enfant doit la comprendre ou la parler chaque jour." },
      { q: "Comment est fixé le salaire ?", a: "Les heures, l’âge des enfants, les soirées et le logement éventuel font le montant. Annoncez votre budget dans la demande : nous vous dirons s’il correspond au poste." },
    ],
  },
};
export const cityFaq = (c: City, s: Service): QA[] => FAQ[c]?.[s] ?? [];
