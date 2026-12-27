import { features } from "@/config";

export const LOCALES = ["fr", "ar", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export type L10n<T = string> = Record<Locale, T>;
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export const CITIES = ["casablanca", "rabat", "marrakech", "tanger"] as const;
export type City = (typeof CITIES)[number];
export const isCity = (v: string): v is City => (CITIES as readonly string[]).includes(v);
export const CITY_CODE: Record<City, string> = { casablanca: "CAS", rabat: "RAB", marrakech: "MAR", tanger: "TAN" };
export const CITY_NAME: Record<City, L10n> = {
  casablanca: { fr: "Casablanca", ar: "الدار البيضاء", en: "Casablanca" },
  rabat: { fr: "Rabat", ar: "الرباط", en: "Rabat" },
  marrakech: { fr: "Marrakech", ar: "مراكش", en: "Marrakech" },
  tanger: { fr: "Tanger", ar: "طنجة", en: "Tangier" },
};

export const ALL_SERVICES = ["nounou", "menage", "chauffeur", "cuisine", "jardin", "gouvernante"] as const;
export type Service = (typeof ALL_SERVICES)[number];
export const SERVICES: Service[] = ALL_SERVICES.filter((s) => s !== "gouvernante" || features.gouvernantes);
export const isService = (v: string): v is Service => (SERVICES as string[]).includes(v);
export const SERVICE_NAME: Record<Service, L10n> = {
  nounou: { fr: "Nounou", ar: "مربية أطفال", en: "Nanny" },
  menage: { fr: "Personnel de ménage", ar: "عاملة منزلية", en: "Housekeeper" },
  chauffeur: { fr: "Chauffeur privé", ar: "سائق خاص", en: "Private chauffeur" },
  cuisine: { fr: "Cuisinière ou cuisinier", ar: "طباخة منزلية", en: "Private cook" },
  jardin: { fr: "Jardinier", ar: "بستاني", en: "Gardener" },
  gouvernante: { fr: "Gouvernante", ar: "مدبرة منزل", en: "House manager" },
};
/** Le mot que les familles tapent dans Google, pour les titres de pages. */
export const SEARCH_NAME: Record<Service, L10n> = { ...SERVICE_NAME,
  menage: { ...SERVICE_NAME.menage, fr: "Femme de ménage" },
  cuisine: { ...SERVICE_NAME.cuisine, fr: "Cuisinière à domicile" },
};
/** Titre de l'onglet et du résultat Google : ajoute le second mot le plus recherché du métier. */
export const TITLE_NAME: Record<Service, L10n> = { ...SEARCH_NAME,
  nounou: { fr: "Nounou et baby-sitter", ar: "مربية وجليسة أطفال", en: "Nanny and babysitter" },
  chauffeur: { ...SEARCH_NAME.chauffeur, en: "Private driver and chauffeur" },
  cuisine: { ...SEARCH_NAME.cuisine, en: "Private cook and chef" },
};
const SLUG_FR: Record<Service, string> = { nounou: "nounou", menage: "femme-de-menage", chauffeur: "chauffeur-prive", cuisine: "cuisiniere", jardin: "jardinier", gouvernante: "gouvernante" };
const SLUG_EN: Record<Service, string> = { nounou: "nanny", menage: "housekeeper", chauffeur: "private-chauffeur", cuisine: "private-cook", jardin: "gardener", gouvernante: "house-manager" };
export const serviceSlug = (s: Service, l: Locale) => (l === "fr" ? SLUG_FR : SLUG_EN)[s];
/** Même page dans une autre langue ; seul le nom du métier change dans l'adresse. */
export function translate(rest: string, from: Locale, to: Locale) {
  const a = from === "fr" ? SLUG_FR : SLUG_EN, b = to === "fr" ? SLUG_FR : SLUG_EN, find = (p: string) => (Object.keys(a) as Service[]).find((s) => a[s] === p);
  return `/${to}${rest.split("/").map((p) => { const s = find(p); return s ? b[s] : p; }).join("/")}`;
}
export const serviceFromSlug = (slug: string, l: Locale) => SERVICES.find((s) => serviceSlug(s, l) === slug);

export const STAGES = ["nouvelle", "a_contacter", "qualifiee", "recherche", "preselection", "presentes", "entretien", "decision", "placement", "suivi", "cloture"] as const;
export type Stage = (typeof STAGES)[number];
export const STAGE_LABEL: Record<Stage, string> = {
  nouvelle: "Nouvelle demande", a_contacter: "À contacter", qualifiee: "Besoin qualifié", recherche: "Recherche en cours",
  preselection: "Profils présélectionnés", presentes: "Profils présentés", entretien: "Entretien programmé", decision: "Décision client",
  placement: "Placement confirmé", suivi: "Suivi", cloture: "Clôturé",
};
/** Ce que voit le client : jamais « profil trouvé » avant une validation humaine. */
export const STAGE_CLIENT: Record<Stage, L10n> = {
  nouvelle: { fr: "Demande reçue", ar: "توصلنا بطلبكم", en: "Request received" },
  a_contacter: { fr: "Un conseiller va vous contacter", ar: "سيتصل بكم مستشار", en: "An adviser will contact you" },
  qualifiee: { fr: "Besoin confirmé", ar: "تم تحديد حاجتكم", en: "Need confirmed" },
  recherche: { fr: "Recherche en cours", ar: "البحث جار", en: "Search in progress" },
  preselection: { fr: "Étude des profils par nos recruteurs", ar: "فريقنا يدرس الملفات", en: "Our recruiters are reviewing profiles" },
  presentes: { fr: "Des profils vous sont proposés", ar: "ملفات مقترحة عليكم", en: "Profiles are ready for you" },
  entretien: { fr: "Entretien programmé", ar: "تمت برمجة مقابلة", en: "Interview scheduled" },
  decision: { fr: "En attente de votre décision", ar: "في انتظار قراركم", en: "Awaiting your decision" },
  placement: { fr: "Placement confirmé", ar: "تم تأكيد التوظيف", en: "Placement confirmed" },
  suivi: { fr: "Suivi", ar: "المتابعة", en: "Follow-up" },
  cloture: { fr: "Demande clôturée", ar: "تم إغلاق الطلب", en: "Request closed" },
};

/** Réponses normalisées, partagées par les formulaires, le CRM et le rapprochement. */
export const AVAILABILITY: Record<string, L10n> = {
  temps_plein: { fr: "Temps plein", ar: "دوام كامل", en: "Full time" },
  temps_partiel: { fr: "Temps partiel", ar: "دوام جزئي", en: "Part time" },
  loge: { fr: "Logé sur place", ar: "مع الإقامة", en: "Live-in" },
  ponctuel: { fr: "Ponctuel", ar: "عند الحاجة", en: "Occasional" },
};
export const LANGUAGES: Record<string, L10n> = {
  darija: { fr: "Darija", ar: "الدارجة", en: "Darija" }, arabe: { fr: "Arabe", ar: "العربية", en: "Arabic" },
  francais: { fr: "Français", ar: "الفرنسية", en: "French" }, anglais: { fr: "Anglais", ar: "الإنجليزية", en: "English" },
  espagnol: { fr: "Espagnol", ar: "الإسبانية", en: "Spanish" }, amazigh: { fr: "Amazigh", ar: "الأمازيغية", en: "Amazigh" },
  wolof: { fr: "Wolof", ar: "الولوف", en: "Wolof" }, tagalog: { fr: "Tagalog", ar: "التاغالوغ", en: "Tagalog" },
};
export const SKILLS: Record<Service, Record<string, L10n>> = {
  nounou: {
    nourrissons: { fr: "Nourrissons", ar: "الرضع", en: "Newborns and infants" }, petite_enfance: { fr: "Enfants de 1 à 5 ans", ar: "الأطفال من سنة إلى 5 سنوات", en: "Children aged 1 to 5" },
    scolaire: { fr: "Accompagnement scolaire", ar: "المواكبة المدرسية", en: "School support" }, repas_enfants: { fr: "Repas des enfants", ar: "وجبات الأطفال", en: "Children’s meals" },
    eveil: { fr: "Jeux et éveil", ar: "اللعب والتنمية", en: "Play and early learning" }, secourisme: { fr: "Premiers secours", ar: "الإسعافات الأولية", en: "First aid" },
  },
  menage: {
    entretien: { fr: "Entretien quotidien", ar: "التنظيف اليومي", en: "Daily upkeep" }, repassage: { fr: "Repassage", ar: "الكي", en: "Ironing" },
    linge: { fr: "Entretien du linge", ar: "العناية بالغسيل", en: "Laundry care" }, approfondi: { fr: "Nettoyage approfondi", ar: "التنظيف العميق", en: "Deep cleaning" },
    rangement: { fr: "Organisation des espaces", ar: "تنظيم الفضاءات", en: "Organising spaces" }, service_table: { fr: "Service à table", ar: "خدمة المائدة", en: "Table service" },
  },
  chauffeur: {
    famille: { fr: "Trajets familiaux", ar: "تنقلات العائلة", en: "Family journeys" }, ecole: { fr: "Trajets scolaires", ar: "التنقل المدرسي", en: "School runs" },
    direction: { fr: "Déplacements professionnels", ar: "التنقلات المهنية", en: "Business travel" }, longue_distance: { fr: "Longue distance", ar: "المسافات الطويلة", en: "Long distance" },
    aeroport: { fr: "Transferts aéroport", ar: "التنقل من وإلى المطار", en: "Airport transfers" }, entretien_vehicule: { fr: "Entretien courant du véhicule", ar: "العناية بالسيارة", en: "Routine vehicle care" },
  },
  cuisine: {
    marocaine: { fr: "Cuisine marocaine", ar: "الطبخ المغربي", en: "Moroccan cooking" }, internationale: { fr: "Cuisine internationale", ar: "الطبخ العالمي", en: "International cooking" },
    patisserie: { fr: "Pâtisserie", ar: "الحلويات", en: "Pastry" }, regimes: { fr: "Régimes et préférences alimentaires", ar: "الأنظمة الغذائية", en: "Dietary preferences" },
    receptions: { fr: "Réceptions familiales", ar: "المناسبات العائلية", en: "Family receptions" }, provisions: { fr: "Menus et provisions", ar: "تدبير القوائم والمشتريات", en: "Menus and provisions" },
  },
  jardin: {
    pelouse: { fr: "Pelouses", ar: "العشب", en: "Lawns" }, taille: { fr: "Taille des végétaux", ar: "تقليم النباتات", en: "Pruning" },
    arrosage: { fr: "Arrosage", ar: "السقي", en: "Watering" }, plantation: { fr: "Plantations", ar: "الغرس", en: "Planting" },
    potager: { fr: "Potager et fruitiers", ar: "الخضر والأشجار المثمرة", en: "Kitchen garden and fruit trees" }, exterieurs: { fr: "Espaces extérieurs", ar: "الفضاءات الخارجية", en: "Outdoor areas" },
  },
  gouvernante: {
    equipe: { fr: "Organisation du personnel", ar: "تنظيم الطاقم", en: "Staff organisation" }, supervision: { fr: "Supervision de l’entretien", ar: "الإشراف على الصيانة", en: "Upkeep supervision" },
    intervenants: { fr: "Coordination des intervenants", ar: "تنسيق المتدخلين", en: "Contractor coordination" }, protocoles: { fr: "Protocoles privés", ar: "البروتوكولات الخاصة", en: "Private protocols" },
  },
};
export const skillLabel = (key: string, l: Locale = "fr") => { for (const s of ALL_SERVICES) if (SKILLS[s][key]) return SKILLS[s][key][l]; return key; };

/** The Darfiamane Standard : critères strictement professionnels, plus ceux propres à chaque métier. */
export const CRITERIA: { key: string; label: L10n }[] = [
  { key: "experience", label: { fr: "Expérience pertinente", ar: "الخبرة الملائمة", en: "Relevant experience" } },
  { key: "technique", label: { fr: "Compétences techniques", ar: "الكفاءات التقنية", en: "Technical skills" } },
  { key: "references", label: { fr: "Références professionnelles", ar: "المراجع المهنية", en: "Professional references" } },
  { key: "communication", label: { fr: "Communication", ar: "التواصل", en: "Communication" } },
  { key: "ponctualite", label: { fr: "Ponctualité", ar: "احترام المواعيد", en: "Punctuality" } },
  { key: "organisation", label: { fr: "Organisation", ar: "التنظيم", en: "Organisation" } },
  { key: "savoir_etre", label: { fr: "Savoir-être", ar: "حسن التعامل", en: "Conduct" } },
  { key: "discretion", label: { fr: "Discrétion", ar: "الكتمان", en: "Discretion" } },
  { key: "disponibilite", label: { fr: "Disponibilité", ar: "التوفر", en: "Availability" } },
  { key: "adequation", label: { fr: "Adéquation avec les missions", ar: "ملاءمة المهام", en: "Fit with the duties" } },
  { key: "qualifications", label: { fr: "Qualifications spécifiques", ar: "المؤهلات الخاصة", en: "Specific qualifications" } },
  { key: "protocoles", label: { fr: "Respect des protocoles du poste", ar: "احترام قواعد المنصب", en: "Respect for the role’s protocols" } },
];
export const TRADE_CRITERIA: Record<Service, L10n[]> = {
  nounou: [
    { fr: "Connaissance des besoins selon l’âge de l’enfant", ar: "معرفة حاجات الطفل حسب سنه", en: "Understanding of children’s needs by age" },
    { fr: "Conduite à tenir face à un incident", ar: "حسن التصرف عند وقوع حادث", en: "Response to an incident" },
    { fr: "Qualité des échanges avec les parents", ar: "جودة التواصل مع الوالدين", en: "Quality of communication with parents" }],
  menage: [
    { fr: "Connaissance des surfaces, textiles et produits", ar: "معرفة الأسطح والأنسجة والمواد", en: "Knowledge of surfaces, fabrics and products" },
    { fr: "Méthode et finition", ar: "المنهجية والإتقان", en: "Method and finish" },
    { fr: "Soin apporté aux objets personnels", ar: "العناية بالأغراض الشخصية", en: "Care for personal belongings" }],
  chauffeur: [
    { fr: "Permis valide et historique de conduite déclaré", ar: "رخصة سارية وسجل سياقة مصرح به", en: "Valid licence and declared driving record" },
    { fr: "Conduite souple et préventive, évaluée sur route", ar: "سياقة سلسة ووقائية تُقيَّم على الطريق", en: "Smooth, preventive driving, assessed on the road" },
    { fr: "Connaissance de la ville et des itinéraires", ar: "معرفة المدينة والمسارات", en: "Knowledge of the city and routes" }],
  cuisine: [
    { fr: "Hygiène et chaîne du froid", ar: "النظافة وسلسلة التبريد", en: "Hygiene and cold chain" },
    { fr: "Essai pratique en cuisine", ar: "اختبار تطبيقي في المطبخ", en: "Practical kitchen trial" },
    { fr: "Gestion des allergies et préférences", ar: "تدبير الحساسيات والتفضيلات", en: "Handling of allergies and preferences" }],
  jardin: [
    { fr: "Connaissance des végétaux et des saisons", ar: "معرفة النباتات والفصول", en: "Knowledge of plants and seasons" },
    { fr: "Usage sûr des outils et produits", ar: "الاستعمال الآمن للأدوات والمواد", en: "Safe use of tools and products" },
    { fr: "Gestion raisonnée de l’eau", ar: "ترشيد استعمال الماء", en: "Careful water management" }],
  gouvernante: [
    { fr: "Expérience d’encadrement", ar: "خبرة في التأطير", en: "Management experience" },
    { fr: "Planification d’une résidence", ar: "تخطيط شؤون الإقامة", en: "Running a residence" },
    { fr: "Gestion d’un budget courant", ar: "تدبير ميزانية جارية", en: "Managing a running budget" }],
};
