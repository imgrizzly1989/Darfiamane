import type { City, L10n } from "@/lib/domain";
/** Titres et descriptions des pages fixes. Le gabarit du site ajoute « | Darfiamane » : ne jamais écrire la marque dans un titre (test : tests/meta.test.ts).
 *  Titre : 25 à 52 caractères. Description : 120 à 160. h1 : seulement quand le titre visible de la page est une expression de marque en anglais. */
export type PageMeta = { title: string; desc: string; h1?: string };
export const PAGE_META = {
  "/services": {
    fr: { title: "Nos services de personnel de maison", desc: "Nounou, femme de ménage, chauffeur privé, cuisinière et jardinier : découvrez chaque métier, ses missions et la façon dont nous menons la recherche.", h1: "Nos services de personnel de maison" },
    ar: { title: "خدمات العمالة المنزلية بالمغرب", desc: "مربية أطفال وعاملة منزلية وسائق خاص وطباخة وبستاني: تعرفوا على كل مهنة ومهامها وطريقتنا في البحث عن الشخص المناسب لبيتكم في المغرب.", h1: "خدماتنا المنزلية" },
    en: { title: "Our household staff services in Morocco", desc: "Nannies, housekeepers, private drivers, cooks and gardeners: see what each role involves in a Moroccan home and how we carry out the search for you.", h1: "Our household staff services" },
  },
  "/signature": {
    fr: { title: "Recrutement de personnel de maison au Maroc", desc: "Darfiamane Signature : un besoin écrit, des profils étudiés par un recruteur, une rencontre avant de décider et une offre claire, pour la vie de tous les jours." },
    ar: { title: "توظيف العاملين في المنازل بالمغرب", desc: "دارفيامان Signature للأسر: حاجة مكتوبة، وملفات يدرسها مسؤول توظيف، ولقاء قبل القرار، وعرض واضح للحياة اليومية في الدار البيضاء والرباط ومراكش وطنجة." },
    en: { title: "Household staff recruitment in Morocco", desc: "Darfiamane Signature: a written brief, profiles reviewed by a recruiter, a meeting before you decide and a clear offer, for everyday family life in Morocco." },
  },
  "/privilege": {
    fr: { title: "Personnel de maison haut de gamme au Maroc", desc: "Darfiamane Privilege, pour les résidences privées et les dirigeants : tenue professionnelle, protocoles, confidentialité et coordination, après une consultation.", h1: "Personnel de maison haut de gamme au Maroc" },
    ar: { title: "طاقم منزلي راق للإقامات الخاصة بالمغرب", desc: "دارفيامان Privilege للإقامات الخاصة والمسيرين: لباس مهني وبروتوكولات واضحة وسرية معززة وتنسيق للطاقم، انطلاقا من استشارة خاصة.", h1: "طاقم منزلي راق للإقامات الخاصة بالمغرب" },
    en: { title: "High-end household staff in Morocco", desc: "Darfiamane Privilege, for private residences and executives: professional dress, house protocols, confidentiality and coordination, after a private consultation.", h1: "High-end household staff in Morocco" },
  },
  "/privilege/consultation": {
    fr: { title: "Consultation privée pour votre personnel de maison", desc: "Décrivez en toute confidentialité votre résidence, les professionnels recherchés et vos protocoles. Un conseiller vous rappelle pour préparer la recherche.", h1: "Consultation privée pour votre personnel de maison" },
    ar: { title: "استشارة خاصة لاختيار طاقم إقامتكم", desc: "صفوا لنا بكل سرية إقامتكم والمهنيين الذين تبحثون عنهم وقواعد البيت. يتصل بكم مستشار بعد ذلك لتحضير البحث والاتفاق على الخطوات المقبلة.", h1: "استشارة خاصة لاختيار طاقم إقامتكم" },
    en: { title: "Private consultation for your household staff", desc: "Describe your residence, the professionals you need and your house rules in confidence. An adviser then calls you back to prepare the search with you.", h1: "Private consultation for your household staff" },
  },
  "/standard": {
    fr: { title: "Nos critères de sélection du personnel de maison", desc: "Douze critères communs, une grille propre à chaque métier, des références contactées avec accord et une décision humaine : notre méthode, expliquée simplement.", h1: "Nos critères de sélection du personnel de maison" },
    ar: { title: "معاييرنا لاختيار العاملين في المنازل", desc: "اثنا عشر معيارا مشتركا، وشبكة خاصة بكل مهنة، ومراجع نتصل بها بموافقة المرشح، وقرار يتخذه إنسان لا برنامج: هذه طريقتنا مشروحة ببساطة.", h1: "معاييرنا لاختيار العاملين في المنازل" },
    en: { title: "How we select household staff", desc: "Twelve shared criteria, a grid for each profession, references contacted with consent and a human decision: our selection method, explained in plain words.", h1: "How we select household staff" },
  },
  "/recherche": {
    fr: { title: "Trouver du personnel de maison au Maroc", desc: "Quatre étapes, environ trois minutes : le métier, la ville, vos horaires et vos coordonnées. Un conseiller lit votre demande avant de vous répondre.", h1: "Trouver votre personnel de maison" },
    ar: { title: "ابحثوا عن عاملين لمنزلكم بالمغرب", desc: "أربع مراحل في حوالي ثلاث دقائق: المهنة والمدينة والمواعيد ومعلومات الاتصال. يقرأ مستشار طلبكم بعناية قبل أن يجيبكم على واتساب أو بالهاتف.", h1: "ابحثوا عن العاملين المناسبين لبيتكم" },
    en: { title: "Find household staff in Morocco", desc: "Four steps, about three minutes: the role, your city, your hours and how to reach you. An adviser reads your request before answering you personally.", h1: "Find your household staff" },
  },
  "/carrieres": {
    fr: { title: "Emploi : nounou, femme de ménage, chauffeur", desc: "Vous êtes nounou, cuisinière, chauffeur, jardinier ou femme de ménage ? Présentez votre expérience : un recruteur lit chaque candidature et votre dossier reste privé." },
    ar: { title: "عمل: مربية، عاملة منزلية، سائق خاص", desc: "هل أنتم مربية أطفال أو طباخة أو سائق أو بستاني أو عاملة منزلية؟ قدموا خبرتكم: يقرأ مسؤول توظيف كل ترشيح ويبقى ملفكم خاصا لا ينشر أبدا." },
    en: { title: "Jobs for nannies, housekeepers and drivers", desc: "Are you a nanny, cook, driver, gardener or housekeeper in Morocco? Tell us about your experience: a recruiter reads every application and your file stays private." },
  },
  "/partenaires": {
    fr: { title: "Partenaires : immobilier, villas, conciergeries", desc: "Agences immobilières, gestion de villas, conciergeries, relocation, hôtels et riads : proposez un partenariat pour orienter vos clients vers du personnel de maison." },
    ar: { title: "الشركاء: العقار والفيلات والكونسييرج", desc: "وكالات عقارية وتدبير الفيلات والكونسييرج وشركات الانتقال والفنادق والرياضات: اقترحوا شراكة لتوجيه زبنائكم نحو عاملين منزليين مناسبين." },
    en: { title: "Partners: property, villas and concierges", desc: "Estate agencies, villa managers, concierges, relocation firms, hotels and riads: propose a partnership to help your clients find suitable household staff." },
  },
  "/a-propos": {
    fr: { title: "À propos de notre agence de personnel de maison", desc: "Darfiamane vient de « دار في أمان », une maison en paix. Découvrez ce qui guide notre travail auprès des familles et des professionnels de la maison." },
    ar: { title: "من نحن: وكالة لخدمة البيوت بالمغرب", desc: "دارفيامان من «دار في أمان». تعرفوا على ما يوجه عملنا مع الأسر والمهنيين: الإنصات، وكتابة ما هو منتظر، والتحقق، ثم اختيار حر بعد لقاء حقيقي." },
    en: { title: "About our household staff agency", desc: "Darfiamane comes from “دار في أمان”, a house at peace. Read what guides our work with families and with the professionals who look after their homes." },
  },
  "/contact": {
    fr: { title: "Contact : parler de votre recherche", desc: "WhatsApp, téléphone ou formulaire : choisissez le moyen qui vous convient pour parler de votre recherche de personnel de maison à un conseiller Darfiamane." },
    ar: { title: "اتصلوا بنا للحديث عن بحثكم", desc: "واتساب أو الهاتف أو نموذج الطلب: اختاروا الوسيلة التي تناسبكم للحديث مع مستشار من دارفيامان عن العاملين الذين تبحثون عنهم لبيتكم." },
    en: { title: "Contact: talk about your search", desc: "WhatsApp, phone or a detailed form: choose whichever suits you to talk to a Darfiamane adviser about the household staff you are looking for in Morocco." },
  },
  "/confidentialite": {
    fr: { title: "Politique de confidentialité", desc: "Quelles informations nous recueillons pour une recherche ou une candidature, pourquoi, qui peut les consulter et comment exercer vos droits selon la loi 09-08." },
    ar: { title: "سياسة الخصوصية وحماية المعطيات", desc: "المعلومات التي نجمعها عند طلب بحث أو ترشيح، وسبب جمعها، ومن يمكنه الاطلاع عليها، وكيف تمارسون حقوقكم وفق القانون المغربي رقم 09-08." },
    en: { title: "Privacy policy and your data rights", desc: "What we collect for a search or an application, why we need it, who can see it and how to exercise your rights under Moroccan Law 09-08 on personal data." },
  },
  "/mentions-legales": {
    fr: { title: "Mentions légales et éditeur du site", desc: "Éditeur, téléphone et statut des photographies du site Darfiamane : les images sont des illustrations réalisées par ordinateur, pas des portraits de personnes réelles." },
    ar: { title: "الإشعار القانوني وناشر الموقع", desc: "الناشر والهاتف وطبيعة صور موقع دارفيامان: الصور توضيحية أنجزت بالحاسوب، ولا تمثل أشخاصا حقيقيين يعملون معنا أو زبناء أو إقاماتهم." },
    en: { title: "Legal notice and website publisher", desc: "Publisher, phone number and status of the photographs on the Darfiamane website: images are computer-generated illustrations, not portraits of real people." },
  },
  "/journal": {
    fr: { title: "Journal : conseils pour votre personnel de maison", desc: "Prix, salaires, entretiens, contrat, organisation : des articles pratiques et sourcés pour choisir une nounou, une femme de ménage ou un chauffeur au Maroc." },
    ar: { title: "المجلة: نصائح لاختيار العاملين في البيت", desc: "مقالات عملية ومبنية على مصادر واضحة لاختيار مربية أطفال أو عاملة منزلية بالمغرب، وتنظيم العمل في البيت باحترام وفي إطار القانون." },
    en: { title: "Journal: hiring household staff in Morocco", desc: "Practical, sourced articles for families and expatriates hiring a nanny, a housekeeper or villa staff in Morocco: pay, contracts, interviews and daily life." },
  },
} satisfies Record<string, L10n<PageMeta>>;
export type PagePath = keyof typeof PAGE_META;

export const HOME_META: L10n<PageMeta & { h1: string }> = {
  fr: { title: "Agence de personnel de maison au Maroc | Darfiamane", h1: "Agence de personnel de maison au Maroc", desc: "Nounou, femme de ménage, chauffeur, cuisinière ou jardinier à Casablanca, Rabat, Marrakech et Tanger. Une recherche personnalisée, puis votre décision." },
  ar: { title: "وكالة عاملات منزليات ومربيات بالمغرب | دارفيامان", h1: "وكالة عاملات منزليات ومربيات بالمغرب", desc: "مربية أطفال، عاملة منزلية، سائق خاص، طباخة أو بستاني في الدار البيضاء والرباط ومراكش وطنجة. بحث شخصي حسب حاجتكم، ولقاء، ثم قراركم." },
  en: { title: "Household staff agency in Morocco | Darfiamane", h1: "Household staff agency in Morocco", desc: "Nannies, housekeepers, private drivers, cooks and gardeners in Casablanca, Rabat, Marrakech and Tangier. A personal search, a meeting, then your decision." },
};

export const CITY_META: Record<City, L10n<{ title: string; desc: string }>> = {
  casablanca: {
    fr: { title: "Agence de personnel de maison à Casablanca", desc: "Personnel de maison à Casablanca : nounou, femme de ménage, chauffeur, cuisinière et jardinier, d’Anfa à Bouskoura. Vous rencontrez, puis vous décidez." },
    ar: { title: "وكالة عاملات منزليات في الدار البيضاء", desc: "عاملة منزلية أو مربية أطفال أو سائق أو طباخة أو بستاني في الدار البيضاء، من أنفا إلى بوسكورة. بحث حسب مواعيدكم وحيكم ثم لقاء قبل القرار." },
    en: { title: "Household staff agency in Casablanca", desc: "Household staff in Casablanca, from Anfa to Bouskoura: nannies, housekeepers, private drivers, cooks and gardeners. You meet people before deciding." },
  },
  rabat: {
    fr: { title: "Agence de personnel de maison à Rabat", desc: "Personnel de maison à Rabat, Souissi, Hay Riad et Agdal : nounou, femme de ménage, chauffeur, cuisinière et jardinier pour familles et résidences privées." },
    ar: { title: "وكالة عاملات منزليات في الرباط", desc: "عاملة منزلية أو مربية أو سائق أو طباخة أو بستاني في الرباط والسويسي وحي الرياض وأكدال، للأسر والإقامات الخاصة. لقاء قبل اتخاذ القرار." },
    en: { title: "Household staff agency in Rabat", desc: "Household staff in Rabat, Souissi, Hay Riad and Agdal: nannies, housekeepers, drivers, cooks and gardeners for families, diplomats and private residences." },
  },
  marrakech: {
    fr: { title: "Agence de personnel de maison à Marrakech", desc: "Personnel de villa et de maison à Marrakech : cuisinière, femme de ménage, jardinier, chauffeur et nounou, pour l’année, une saison ou un séjour." },
    ar: { title: "وكالة عاملات منزليات في مراكش", desc: "طاقم للفيلات والرياضات الخاصة في مراكش: طباخة وعاملة منزلية وبستاني وسائق ومربية أطفال، طوال السنة أو خلال الموسم أو لإقامة قصيرة." },
    en: { title: "Villa and household staff in Marrakech", desc: "Villa staff in Marrakech for private homes, riads and second residences: cooks, housekeepers, gardeners, drivers and nannies, year-round or seasonal." },
  },
  tanger: {
    fr: { title: "Agence de personnel de maison à Tanger", desc: "Personnel de maison à Tanger : nounou, femme de ménage, chauffeur, cuisinière et jardinier. Préparez votre maison avant votre arrivée depuis l’étranger." },
    ar: { title: "وكالة عاملات منزليات في طنجة", desc: "عاملة منزلية أو مربية أو سائق أو طباخة أو بستاني في طنجة. جهزوا بيتكم قبل وصولكم من الخارج، والتقوا بالمرشحين عن بعد أو في المدينة." },
    en: { title: "Household staff agency in Tangier", desc: "Household staff in Tangier: nannies, housekeepers, drivers, cooks and gardeners. Prepare your home from abroad and meet candidates remotely or on site." },
  },
};
