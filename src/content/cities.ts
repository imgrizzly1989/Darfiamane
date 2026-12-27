import { nb } from "@/lib/typo";
import { CITY_SERVICE_EXTRA } from "./cities-extra";
import type { City, L10n, Locale, Service } from "@/lib/domain";
import { cityFaq } from "./city-faq";
import { DETAILS as ar } from "./city-details/ar";
import { DETAILS as en } from "./city-details/en";
import { DETAILS as fr } from "./city-details/fr";

export type CityContent = { h1: string; lead: string; body: string[]; areas: string; metaDesc: string };
export const CITY_CONTENT: Record<City, L10n<CityContent>> = {
  casablanca: {
    fr: { h1: "Votre personnel de maison à Casablanca", lead: "Une ville qui va vite, et des foyers qui ont besoin de points fixes.",
      body: ["À Casablanca, la première question est souvent celle des horaires. Entre l’école, le bureau et la circulation, une arrivée à 7 h 30 ou à 8 h 30 ne change pas seulement la matinée : elle change aussi les quartiers où chercher.", "Nous précisons donc le trajet du personnel autant que le vôtre. Une personne qui met quarante minutes pour venir restera plus longtemps qu’une personne qui en met quatre-vingt-dix."],
      areas: "Anfa, Aïn Diab, Californie, Oasis, Maârif, Gauthier, Racine, Bouskoura, Dar Bouazza", metaDesc: "Agence de personnel de maison à Casablanca : nounou, femme de ménage, chauffeur privé, cuisinière et jardinier. Recherche personnalisée et rencontre avant décision." },
    ar: { h1: "طاقم بيتكم في الدار البيضاء", lead: "مدينة سريعة الإيقاع وبيوت تحتاج إلى الثبات.",
      body: ["في الدار البيضاء غالبا ما يكون السؤال الأول عن المواعيد. فبين المدرسة والمكتب وحركة السير، الوصول في السابعة والنصف أو الثامنة والنصف يغير الأحياء التي نبحث فيها.", "لذلك ندرس مسار العاملين كما ندرس مساركم، لأن قرب السكن عامل أساسي في الاستقرار."],
      areas: "أنفا، عين الذئاب، كاليفورنيا، الوازيس، المعاريف، غوتييه، راسين، بوسكورة، دار بوعزة", metaDesc: "وكالة لخدمات البيوت في الدار البيضاء: مربية أطفال، عاملة منزلية، سائق خاص، طباخة وبستاني." },
    en: { h1: "Household staff in Casablanca", lead: "A city that moves fast, and homes that need fixed points.",
      body: ["In Casablanca the first question is usually about hours. Between school, office and traffic, arriving at 7.30 or 8.30 changes which neighbourhoods we search in.", "So we look at the staff member’s journey as closely as yours. Someone who lives nearby is far more likely to stay."],
      areas: "Anfa, Aïn Diab, Californie, Oasis, Maârif, Gauthier, Racine, Bouskoura, Dar Bouazza", metaDesc: "Domestic staffing in Casablanca: nannies, housekeepers, private chauffeurs, cooks and gardeners. A personal search, and you meet before deciding." },
  },
  rabat: {
    fr: { h1: "Votre personnel de maison à Rabat", lead: "Des foyers discrets, souvent plurilingues, attachés à la stabilité.",
      body: ["Rabat accueille des administrations, des ambassades et des organisations internationales. Beaucoup de familles y vivent en deux ou trois langues et reçoivent chez elles.", "La recherche porte alors autant sur la langue et les usages que sur la technique : savoir accueillir un invité, prendre un message en anglais, respecter une consigne de confidentialité."],
      areas: "Souissi, Hay Riad, Agdal, Bir Kacem, Ambassadeurs, Les Orangers, Salé, Témara", metaDesc: "Personnel de maison à Rabat : nounou, femme de ménage, chauffeur, cuisinière et jardinier pour familles, diplomates et résidences privées." },
    ar: { h1: "طاقم بيتكم في الرباط", lead: "بيوت هادئة متعددة اللغات تبحث عن الاستقرار.",
      body: ["تحتضن الرباط إدارات وسفارات ومنظمات دولية، وتعيش فيها أسر كثيرة بلغتين أو ثلاث وتستقبل ضيوفها في البيت.", "لذلك يشمل البحث اللغة والأعراف بقدر ما يشمل المهارة: استقبال ضيف، أو تدوين رسالة، أو احترام السرية."],
      areas: "السويسي، حي الرياض، أكدال، بير قاسم، السفراء، الليمون، سلا، تمارة", metaDesc: "طاقم منزلي في الرباط: مربية أطفال، عاملة منزلية، سائق، طباخة وبستاني للأسر والإقامات الخاصة." },
    en: { h1: "Household staff in Rabat", lead: "Discreet homes, often multilingual, that value stability.",
      body: ["Rabat is home to ministries, embassies and international organisations. Many families live in two or three languages and entertain at home.", "The search is then as much about language and custom as technique: greeting a guest, taking a message in English, keeping a confidence."],
      areas: "Souissi, Hay Riad, Agdal, Bir Kacem, Ambassadeurs, Les Orangers, Salé, Témara", metaDesc: "Household staff in Rabat: nannies, housekeepers, chauffeurs, cooks and gardeners for families, diplomats and private residences." },
  },
  marrakech: {
    fr: { h1: "Votre personnel de maison à Marrakech", lead: "Des maisons ouvertes, des jardins exigeants et des saisons marquées.",
      body: ["À Marrakech, une maison vit rarement au même rythme toute l’année. Des propriétaires arrivent pour dix jours, des amis suivent, puis la villa se referme pour l’été.", "Nous distinguons le socle permanent, comme l’entretien et le jardin, des renforts de saison. Vous évitez ainsi de recruter dans l’urgence la veille d’une arrivée."],
      areas: "Palmeraie, Hivernage, Guéliz, Targa, Agdal, route de l’Ourika, route d’Amizmiz, médina", metaDesc: "Personnel de maison à Marrakech pour villas, riads privés et résidences secondaires : cuisinière, femme de ménage, jardinier, chauffeur et nounou." },
    ar: { h1: "طاقم بيتكم في مراكش", lead: "بيوت مفتوحة وحدائق تحتاج إلى عناية وفصول واضحة.",
      body: ["نادرا ما تعيش البيوت في مراكش بالإيقاع نفسه طوال السنة: يصل المالكون لعشرة أيام ثم يلتحق بهم الأصدقاء، وتغلق الفيلا أبوابها في الصيف.", "لذلك نميز بين الطاقم الدائم، كالعناية بالبيت والحديقة، والدعم الموسمي، حتى لا يتم التوظيف على عجل."],
      areas: "النخيل، الحي الشتوي، جليز، تاركة، أكدال، طريق أوريكا، طريق أمزميز، المدينة العتيقة", metaDesc: "طاقم منزلي في مراكش للفيلات والرياضات الخاصة والإقامات الثانوية: طباخة، عاملة منزلية، بستاني، سائق ومربية." },
    en: { h1: "Household staff in Marrakech", lead: "Open houses, demanding gardens and marked seasons.",
      body: ["A house in Marrakech rarely keeps the same pace all year. Owners come for ten days, friends follow, then the villa closes for the summer.", "We separate the permanent core, such as upkeep and garden, from seasonal support, so that nobody is recruited in a rush the day before an arrival."],
      areas: "Palmeraie, Hivernage, Guéliz, Targa, Agdal, Ourika road, Amizmiz road, medina", metaDesc: "Household staff in Marrakech for villas, private riads and second homes: private cooks, housekeepers, gardeners, chauffeurs and nannies." },
  },
  tanger: {
    fr: { h1: "Votre personnel de maison à Tanger", lead: "Entre deux mers, des familles qui vont et viennent.",
      body: ["Tanger vit au rythme des arrivées. L’été, de nombreuses familles installées en Europe retrouvent leur maison et veulent la trouver prête le jour même.", "Une demande faite au printemps laisse le temps de rencontrer plusieurs personnes, y compris à distance. L’espagnol, courant dans la région, peut faire partie de vos critères."],
      areas: "Malabata, Marshan, Vieille Montagne, Californie, Iberia, Boubana, Achakar, Cap Spartel", metaDesc: "Personnel de maison à Tanger : nounou, femme de ménage, chauffeur, cuisinière et jardinier. Préparez votre maison avant votre arrivée depuis l’étranger." },
    ar: { h1: "طاقم بيتكم في طنجة", lead: "بين بحرين، أسر تأتي وتذهب.",
      body: ["تعيش طنجة على إيقاع الوصول. ففي الصيف تعود أسر كثيرة مقيمة في أوروبا إلى بيوتها وتريد أن تجدها جاهزة في اليوم نفسه.", "الطلب في الربيع يتيح الوقت للقاء عدة أشخاص ولو عن بعد. ويمكن أن تكون الإسبانية، المنتشرة في المنطقة، ضمن معاييركم."],
      areas: "ملاباطا، مرشان، الجبل الكبير، كاليفورنيا، إيبيريا، بوبانة، أشقار، رأس سبارتيل", metaDesc: "طاقم منزلي في طنجة: مربية أطفال، عاملة منزلية، سائق، طباخة وبستاني. جهزوا بيتكم قبل وصولكم من الخارج." },
    en: { h1: "Household staff in Tangier", lead: "Between two seas, families who come and go.",
      body: ["Tangier lives by arrivals. In summer many families settled in Europe return to their homes and want them ready the same day.", "A request made in spring leaves time to meet several people, even remotely. Spanish, common in the region, can be one of your criteria."],
      areas: "Malabata, Marshan, Old Mountain, Californie, Iberia, Boubana, Achakar, Cap Spartel", metaDesc: "Household staff in Tangier: nannies, housekeepers, chauffeurs, cooks and gardeners. Prepare your home before you arrive from abroad." },
  },
};

export type CS = { lead: string; points: { t: string; b: string }[] };
/** Une page service + ville n'existe que si un contenu propre a été rédigé dans cette langue. */
const CITY_SERVICE: Partial<Record<Locale, Partial<Record<City, Partial<Record<Service, CS>>>>>> = {
  fr: {
    casablanca: {
      nounou: { lead: "À Casablanca, une nounou commence souvent sa journée avant la vôtre, et la termine après les embouteillages.", points: [
        { t: "Des horaires qui tiennent compte du trafic", b: "Si vous rentrez de Sidi Maârouf ou du centre à 19 h, une fin de poste à 18 h 30 créera un conflit dès la première semaine. Fixez l’heure de relève réelle, pas l’heure idéale." },
        { t: "L’école et les activités", b: "Précisez l’adresse de l’école et la façon de s’y rendre : à pied, en taxi, avec un chauffeur. Une nounou à l’aise avec deux enfants dans une rue passante n’a pas le même profil qu’une nounou d’intérieur." },
        { t: "Vivre en appartement", b: "Dans un appartement de Gauthier ou de Racine, prévoyez une sortie quotidienne au parc ou sur la corniche. C’est une compétence à part entière, à évoquer en entretien." }] },
      menage: { lead: "L’air marin, la poussière des chantiers et les grandes baies vitrées : l’entretien casablancais a ses particularités.", points: [
        { t: "L’humidité de l’océan", b: "Près d’Aïn Diab ou de Dar Bouazza, l’aération, les placards et le séchage du linge demandent une attention particulière. Mentionnez les pièces sensibles." },
        { t: "Appartement ou villa", b: "Pour un appartement, quelques demi-journées bien organisées suffisent souvent. Pour une villa à Anfa, Californie ou Bouskoura, le temps plein se discute dès que le linge et les extérieurs s’ajoutent." },
        { t: "La question du trajet", b: "Bouskoura et Dar Bouazza sont mal desservies tôt le matin. Un poste logé ou un transport convenu évite bien des retards." }] },
      chauffeur: { lead: "Conduire à Casablanca, c’est savoir anticiper : les heures, les travaux, et l’humeur des carrefours.", points: [
        { t: "L’anticipation des itinéraires", b: "Nous demandons aux candidats de décrire un trajet réel, par exemple Anfa vers Casanearshore un lundi matin, et leurs solutions de repli." },
        { t: "L’aéroport Mohammed V", b: "Si vous voyagez souvent, dites-le. Le suivi des vols, l’accueil et les horaires de nuit doivent être prévus dans la mission." },
        { t: "Stationnement et attente", b: "Entre deux rendez-vous, le chauffeur attend parfois longtemps. Convenez à l’avance des pauses et du lieu d’attente : c’est une question de respect et de sécurité." }] },
      cuisine: { lead: "À Casablanca, on dîne tard, on reçoit volontiers et l’on mélange les cuisines sans y penser.", points: [
        { t: "Le repas du soir", b: "Beaucoup de familles demandent un dîner prêt à réchauffer. Précisez si la cuisinière part avant le repas ou assure aussi le service." },
        { t: "Le poisson et le marché", b: "La proximité du port change les menus. Une personne qui sait choisir et préparer le poisson vous fera gagner du temps le vendredi comme le dimanche." },
        { t: "Les repas des enfants", b: "Goûters, boîtes-repas et dîner en deux services : comptez ces heures, souvent oubliées, dans votre estimation." }] },
      jardin: { lead: "Vent salé, étés doux et pluies d’hiver : un jardin casablancais pousse presque toute l’année.", points: [
        { t: "Près de la côte", b: "Le sel marque les haies exposées. Le choix des végétaux et un rinçage régulier font une vraie différence à Aïn Diab et à Dar Bouazza." },
        { t: "Toits et terrasses", b: "De nombreux jardins de la ville sont en pots. L’arrosage y est plus fréquent et la charge sur la terrasse doit être connue avant de planter." },
        { t: "Bouskoura et les grands terrains", b: "Au-delà d’une certaine surface, la tonte prend la journée. Indiquez l’équipement sur place et le nombre de mètres carrés de pelouse." }] },
    },
    rabat: {
      nounou: { lead: "Rabat est une ville de familles mobiles : on y arrive pour trois ans, on y inscrit ses enfants, on y cherche vite des repères.", points: [
        { t: "Les langues de la maison", b: "Dites-nous quelle langue la nounou doit parler avec l’enfant, et laquelle avec vous. Ce ne sont pas toujours les mêmes, et cela change la recherche." },
        { t: "Une arrivée au Maroc", b: "Si vous vous installez, la nounou est aussi un relais dans le quartier : pédiatre, parc, garderie. L’expérience auprès de familles expatriées peut figurer dans vos critères." },
        { t: "La sortie d’école", b: "Entre Souissi, Agdal et Hay Riad, les horaires scolaires varient selon les établissements. Transmettez-nous l’emploi du temps complet, mercredi compris." }] },
      menage: { lead: "À Rabat, on demande souvent la même chose : quelqu’un de régulier, de soigneux, et qui sache recevoir.", points: [
        { t: "Les jours de réception", b: "Un déjeuner officiel ou un dîner de famille demande une autre organisation. Signalez leur fréquence : le service à table s’apprend et se vérifie." },
        { t: "Les villas de Souissi", b: "Grandes pièces, parquet, argenterie : une liste des matières délicates aide à trouver une personne qui les connaît déjà." },
        { t: "La discrétion", b: "Documents, conversations, visiteurs. Si votre fonction l’exige, un engagement de confidentialité peut être prévu dans la mission." }] },
      chauffeur: { lead: "À Rabat, un bon chauffeur connaît les ministères, les écoles et la manière d’attendre sans se faire remarquer.", points: [
        { t: "Le protocole", b: "Accueil d’un invité, ordre des places, tenue : pour une fonction officielle ou diplomatique, nous cherchons une expérience du protocole, à vérifier par des références." },
        { t: "L’axe Rabat-Casablanca", b: "Beaucoup de foyers partagent leur semaine entre les deux villes. Ces allers-retours pèsent sur l’amplitude horaire et doivent être annoncés." },
        { t: "Les trajets d’école", b: "Un chauffeur familial dépose, attend un adulte, puis repart. Écrivez les personnes autorisées à récupérer vos enfants." }] },
      cuisine: { lead: "Une table rbatie peut réunir trois générations et deux continents le même soir.", points: [
        { t: "La tradition et le reste", b: "Pastilla, couscous et tajines de fête d’un côté, cuisine légère en semaine de l’autre. Indiquez la part de chacune : peu de profils excellent partout." },
        { t: "Recevoir à domicile", b: "Pour des réceptions régulières, prévoyez un essai sur un menu complet plutôt que sur un seul plat." },
        { t: "Régimes alimentaires", b: "Familles internationales, invités de passage : végétarien, sans gluten, sans porc. La cuisinière doit pouvoir lire une étiquette et poser la question." }] },
      jardin: { lead: "Rabat aime ses jardins, et le climat le permet : doux, humide l’hiver, rarement brûlant.", points: [
        { t: "Les haies de Souissi", b: "Hautes et mitoyennes, elles demandent une taille régulière et du matériel sûr. Au-dessus d’une certaine hauteur, faites appel à un élagueur équipé." },
        { t: "Les pelouses", b: "Un passage hebdomadaire est courant au printemps. En été, un arrosage tôt le matin limite les pertes." },
        { t: "Résidences de fonction", b: "Si le jardin appartient à une institution, vérifiez les règles d’accès et d’assurance avant le premier jour." }] },
    },
    marrakech: {
      nounou: { lead: "À Marrakech, la garde d’enfants suit deux rythmes : celui de l’école, et celui des vacances.", points: [
        { t: "La chaleur", b: "De juin à septembre, les sorties se font tôt ou en fin de journée. Une nounou habituée sait organiser l’intérieur aux heures chaudes et surveiller l’hydratation." },
        { t: "La piscine", b: "Si votre maison a un bassin, la surveillance de l’eau est la première règle de la mission. Nous l’abordons en entretien, et une barrière reste indispensable." },
        { t: "Un séjour de quelques semaines", b: "Pour des vacances, prévenez-nous le plus tôt possible et indiquez les soirées. Une rencontre par appel vidéo avant votre arrivée rassure tout le monde, surtout l’enfant." }] },
      menage: { lead: "Tadelakt, zellige, patios ouverts : l’entretien d’une maison à Marrakech ne s’improvise pas.", points: [
        { t: "Les matières d’ici", b: "Le tadelakt craint les produits acides et le savon noir a ses usages. Demandez à une candidate comment elle nettoie une douche : la réponse est révélatrice." },
        { t: "La poussière et les patios", b: "Un riad se nettoie de haut en bas, chaque jour. Une villa de la Palmeraie demande plutôt une rotation par zones." },
        { t: "Les résidences secondaires", b: "En votre absence, un passage régulier évite les mauvaises surprises : eau, ventilation, linge. À votre retour, la maison est ouverte et prête." }] },
      chauffeur: { lead: "Aéroport, Palmeraie, vallée de l’Ourika : à Marrakech, les distances sont courtes mais les journées longues.", points: [
        { t: "Accueillir vos invités", b: "Un chauffeur de résidence gère souvent des arrivées successives. L’anglais ou le français, et une bonne lecture des horaires de vol, deviennent des critères." },
        { t: "La montagne", b: "Les routes de l’Atlas exigent une autre expérience que la ville, en particulier l’hiver. Précisez si ces trajets sont prévus." },
        { t: "La saison", b: "Si vous n’êtes présent que quelques mois, envisagez une mission datée plutôt qu’un poste permanent peu occupé." }] },
      cuisine: { lead: "Cuisinière de famille ou chef privé pour un séjour : à Marrakech, les deux demandes existent et ne se confondent pas.", points: [
        { t: "Le quotidien", b: "Pour une famille installée à Targa ou à Guéliz, cherchez la régularité : menus de la semaine, marché, cuisine simple et soignée." },
        { t: "Les tables d’hôtes privées", b: "Dix personnes au dîner, trois régimes différents et un service en terrasse : ce poste demande une expérience de volume, et parfois une aide en salle." },
        { t: "La chaleur et l’hygiène", b: "L’été, la chaîne du froid ne pardonne pas. Le stockage, le transport des courses et les buffets extérieurs font partie de l’évaluation." }] },
      jardin: { lead: "Ici, le jardinier est d’abord un gardien de l’eau.", points: [
        { t: "Arroser moins, arroser mieux", b: "Goutte-à-goutte, paillage, arrosage à l’aube. Interrogez le candidat sur le réglage d’un programmateur et la détection d’une fuite." },
        { t: "Palmiers et oliviers", b: "Le palmier se taille à une période précise et l’entretien en hauteur relève d’un spécialiste. L’olivier demande peu, mais au bon moment." },
        { t: "Le jardin en votre absence", b: "Une panne d’arrosage en juillet se paie en quelques jours. Prévoyez des passages réguliers et un compte rendu en photos." }] },
    },
    tanger: {
      nounou: { lead: "À Tanger, beaucoup de demandes suivent le calendrier de l’été et celui des familles installées en Europe.", points: [
        { t: "Pour l’été", b: "Si vous arrivez en juillet, cherchez dès le printemps. Vous pourrez rencontrer plusieurs personnes à distance et l’enfant reconnaîtra un visage à l’arrivée." },
        { t: "Les langues", b: "Français, darija, espagnol, parfois néerlandais ou anglais : dites-nous ce que l’enfant parle réellement au quotidien." },
        { t: "La plage", b: "Entre Malabata et Achakar, les sorties à la mer demandent une vigilance et des règles écrites. Précisez si la nounou peut y aller seule avec l’enfant." }] },
      menage: { lead: "Le vent d’est entre partout, et les maisons vides se referment vite sur leur humidité.", points: [
        { t: "Vent et humidité", b: "Les menuiseries, les terrasses et les armoires en souffrent. Un entretien régulier vaut mieux qu’un grand nettoyage par an." },
        { t: "Avant votre arrivée", b: "Aérer, laver le linge, vérifier l’eau et remplir le réfrigérateur : dressez cette liste une fois, elle servira chaque été." },
        { t: "Les clés", b: "Pour une maison inoccupée, la remise des clés et les visites doivent être tracées. Convenez de qui entre, quand et comment vous êtes informé." }] },
      chauffeur: { lead: "Tanger vit entre son port, son aéroport, sa gare à grande vitesse et la route de Tétouan.", points: [
        { t: "Ports et gares", b: "Tanger Ville et Tanger Med sont deux destinations bien différentes. Un chauffeur local le sait et prévoit le temps nécessaire." },
        { t: "Travailler avec l’Espagne", b: "Pour des déplacements professionnels, l’espagnol peut compter autant que la conduite. Inscrivez-le dans vos critères." },
        { t: "La haute saison", b: "En été, la circulation vers les plages change tous les horaires. Prévoyez une amplitude réaliste et des temps de repos." }] },
      cuisine: { lead: "Une cuisine de passage, marquée par la mer, le Rif et l’Andalousie.", points: [
        { t: "Le poisson", b: "Sardines, daurades, fritures : au nord, savoir choisir et nettoyer le poisson fait partie du métier. Proposez-le lors de l’essai." },
        { t: "Les grandes tablées d’été", b: "Quand la famille se réunit, on passe de quatre à quinze couverts. Prévenez-nous : une aide ponctuelle est parfois plus juste qu’une seule personne épuisée." },
        { t: "Le ramadan", b: "Ftour, dîner et souhour changent entièrement les horaires. Fixez-les à l’avance, avec les jours de repos." }] },
      jardin: { lead: "Le nord est vert, venteux et en pente : le jardin tangérois demande de l’à-propos.", points: [
        { t: "Le vent d’est", b: "Tuteurs, haies brise-vent, espèces adaptées : le jardinier doit penser à l’exposition avant l’esthétique." },
        { t: "Terrains en pente", b: "À la Vieille Montagne ou vers le Cap Spartel, le ruissellement d’hiver emporte la terre. Paillage et plantes couvre-sol protègent les talus." },
        { t: "Entre deux séjours", b: "Un passage toutes les deux semaines garde le jardin présentable. Avant l’été, prévoyez une remise en état complète." }] },
    },
  },
  en: {
    casablanca: { menage: { lead: "Sea air, building dust and tall windows: housekeeping in Casablanca has its own demands.", points: [
      { t: "Ocean humidity", b: "Near Aïn Diab or Dar Bouazza, airing rooms, cupboards and drying laundry need particular care. Tell us which rooms are sensitive." },
      { t: "Apartment or villa", b: "A well-organised few half-days often suit an apartment. In a villa in Anfa, Californie or Bouskoura, full time becomes worth discussing once laundry and outdoor areas are included." },
      { t: "Getting there", b: "Bouskoura and Dar Bouazza are poorly served early in the morning. A live-in role or agreed transport avoids many delays." }] } },
    marrakech: { cuisine: { lead: "A family cook, or a private chef for a stay: Marrakech has both needs, and they are not the same role.", points: [
      { t: "Everyday cooking", b: "For a family living in Targa or Guéliz, look for consistency: weekly menus, the market, simple food done well." },
      { t: "Entertaining at home", b: "Ten people at dinner, three different diets and service on the terrace: this calls for experience with volume, and sometimes help with service." },
      { t: "Heat and hygiene", b: "In summer the cold chain is unforgiving. Storage, bringing the shopping home and outdoor buffets are part of the assessment." }] } },
    rabat: { nounou: { lead: "Rabat is a city of mobile families: they arrive for three years, enrol their children and need bearings quickly.", points: [
      { t: "Languages at home", b: "Tell us which language the nanny should speak with your child, and which with you. They are not always the same, and it changes the search." },
      { t: "New to Morocco", b: "If you are just settling in, the nanny also helps you find your way: paediatrician, park, nursery. Experience with expatriate families can be one of your criteria." },
      { t: "After school", b: "Hours differ between schools in Souissi, Agdal and Hay Riad. Send us the full timetable, including Wednesdays." }] } },
  },
  ar: {
    casablanca: { nounou: { lead: "في الدار البيضاء تبدأ جليسة الأطفال يومها غالبا قبلكم وتنهيه بعد زحمة السير.", points: [
      { t: "مواعيد تراعي حركة السير", b: "إذا كنتم تعودون إلى البيت في السابعة مساء، فإن نهاية العمل في السادسة والنصف ستخلق مشكلا منذ الأسبوع الأول. حددوا الموعد الحقيقي لا المثالي." },
      { t: "المدرسة والأنشطة", b: "وضحوا عنوان المدرسة وطريقة الوصول إليها: مشيا أو بسيارة أجرة أو مع سائق. لكل حالة خبرة مختلفة." },
      { t: "العيش في شقة", b: "خصصوا خروجا يوميا إلى الحديقة أو الكورنيش. إنها مهارة قائمة بذاتها نتحدث عنها في المقابلة." }] } },
    rabat: { menage: { lead: "في الرباط يتكرر الطلب نفسه: عاملة منزلية منتظمة ومتقنة وتحسن استقبال الضيوف.", points: [
      { t: "أيام الاستقبال", b: "الغداء الرسمي أو العشاء العائلي يتطلب تنظيما آخر. أخبرونا بعدد المناسبات، فخدمة المائدة مهارة يمكن التحقق منها." },
      { t: "فيلات السويسي", b: "غرف واسعة وأرضيات خشبية وأوان فضية: قائمة بالمواد الحساسة تساعد على إيجاد شخص يعرفها." },
      { t: "الكتمان", b: "وثائق وأحاديث وزوار. إذا كانت مهامكم تتطلب ذلك، يمكن إدراج التزام بالسرية في المهمة." }] } },
  },
};
/** Le reste de la page : description Google, introduction, organisation, trajets, budget, questions. */
export type QA = { q: string; a: string };
export type CityDetail = Partial<CS> & { desc: string; intro: string[]; time: string; area: string; money: string; faq?: QA[] };
export type CityDetails = Record<City, Partial<Record<Service, CityDetail>>>;
export type CityServicePage = CS & CityDetail & { faq: QA[] };
const DETAILS: Record<Locale, CityDetails> = { fr, ar, en };
/** Rien n'est renvoyé tant que l'accroche, les points et le détail n'existent pas tous dans cette langue. */
export function cityService(l: Locale, c: City, s: Service): CityServicePage | undefined {
  const d = DETAILS[l][c][s], base = CITY_SERVICE[l]?.[c]?.[s] ?? CITY_SERVICE_EXTRA[l]?.[c]?.[s];
  const lead = base?.lead ?? d?.lead, points = base?.points ?? d?.points;
  return d && lead && points ? nb(l, { ...d, lead, points, faq: [...(l === "fr" ? cityFaq(c, s) : []), ...(d.faq ?? [])] }) : undefined;
}
