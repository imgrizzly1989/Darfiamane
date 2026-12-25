import { SKILLS, type L10n, type Service } from "@/lib/domain";
export type Question = { key: string; type: "number" | "text" | "one" | "many"; label: L10n; hint?: L10n; options?: Record<string, L10n> };
const missions = (s: Service): Question => ({ key: "missions", type: "many", label: { fr: "Missions souhaitées", ar: "المهام المطلوبة", en: "Duties needed" }, options: SKILLS[s] });
const freq: Question = { key: "frequence", type: "one", label: { fr: "Fréquence", ar: "الوتيرة", en: "Frequency" }, options: {
  quotidien: { fr: "Tous les jours", ar: "كل يوم", en: "Every day" }, semaine: { fr: "Quelques fois par semaine", ar: "بضع مرات في الأسبوع", en: "A few times a week" },
  hebdo: { fr: "Une fois par semaine", ar: "مرة في الأسبوع", en: "Once a week" }, mois: { fr: "Une ou deux fois par mois", ar: "مرة أو مرتين في الشهر", en: "Once or twice a month" } } };
/** Questions posées uniquement pour le métier choisi. */
export const QUESTIONS: Record<Service, Question[]> = {
  nounou: [
    { key: "enfants", type: "number", label: { fr: "Nombre d’enfants", ar: "عدد الأطفال", en: "Number of children" } },
    { key: "ages", type: "many", label: { fr: "Âge des enfants", ar: "أعمار الأطفال", en: "Children’s ages" }, options: {
      "0-1": { fr: "Moins de 1 an", ar: "أقل من سنة", en: "Under 1" }, "1-3": { fr: "1 à 3 ans", ar: "من سنة إلى 3", en: "1 to 3" }, "3-6": { fr: "3 à 6 ans", ar: "من 3 إلى 6", en: "3 to 6" }, "6-12": { fr: "6 à 12 ans", ar: "من 6 إلى 12", en: "6 to 12" } } },
    missions("nounou"),
    { key: "besoins", type: "text", label: { fr: "Un besoin particulier à connaître ?", ar: "هل هناك حاجة خاصة؟", en: "Any particular need we should know about?" }, hint: { fr: "Rythme, école, règles de la maison. Les questions de santé se traitent de vive voix.", ar: "الإيقاع أو المدرسة أو قواعد البيت. نتحدث عن الأمور الصحية مباشرة.", en: "Rhythm, school, house rules. Health matters are best discussed in person." } }],
  menage: [
    { key: "residence", type: "one", label: { fr: "Type de résidence", ar: "نوع السكن", en: "Type of home" }, options: { appartement: { fr: "Appartement", ar: "شقة", en: "Apartment" }, villa: { fr: "Villa", ar: "فيلا", en: "Villa" }, riad: { fr: "Riad", ar: "رياض", en: "Riad" }, secondaire: { fr: "Résidence secondaire", ar: "إقامة ثانوية", en: "Second home" } } },
    { key: "surface", type: "number", label: { fr: "Surface approximative, en m²", ar: "المساحة التقريبية بالمتر المربع", en: "Approximate floor area, in m²" } }, freq, missions("menage")],
  chauffeur: [
    missions("chauffeur"),
    { key: "vehicule", type: "one", label: { fr: "Avez-vous un véhicule ?", ar: "هل لديكم سيارة؟", en: "Do you have a vehicle?" }, options: { oui: { fr: "Oui, à conduire", ar: "نعم", en: "Yes, to be driven" }, non: { fr: "Non", ar: "لا", en: "No" }, bientot: { fr: "Bientôt", ar: "قريبا", en: "Soon" } } },
    { key: "trajets", type: "text", label: { fr: "Vos trajets habituels", ar: "تنقلاتكم المعتادة", en: "Your usual journeys" }, hint: { fr: "Par exemple : école le matin, bureau, aéroport deux fois par mois", ar: "مثلا: المدرسة صباحا والمكتب والمطار مرتين في الشهر", en: "For example: school in the morning, office, airport twice a month" } }],
  cuisine: [
    { key: "convives", type: "number", label: { fr: "Nombre de personnes à table", ar: "عدد الأشخاص على المائدة", en: "Number of people at the table" } }, missions("cuisine"), freq,
    { key: "alimentation", type: "text", label: { fr: "Préférences ou allergies", ar: "تفضيلات أو حساسيات", en: "Preferences or allergies" } }],
  jardin: [
    { key: "surface", type: "number", label: { fr: "Surface approximative, en m²", ar: "المساحة التقريبية بالمتر المربع", en: "Approximate area, in m²" } },
    { key: "type_jardin", type: "one", label: { fr: "Type de jardin", ar: "نوع الحديقة", en: "Type of garden" }, options: { pelouse: { fr: "Pelouse et massifs", ar: "عشب وأحواض", en: "Lawn and borders" }, sec: { fr: "Jardin sec", ar: "حديقة جافة", en: "Dry garden" }, terrasse: { fr: "Terrasse ou patio", ar: "شرفة أو فناء", en: "Terrace or patio" }, verger: { fr: "Verger ou potager", ar: "أشجار مثمرة أو خضر", en: "Orchard or kitchen garden" } } }, freq, missions("jardin"),
    { key: "equipement", type: "text", label: { fr: "Matériel disponible sur place", ar: "المعدات المتوفرة", en: "Equipment on site" } }],
  gouvernante: [{ key: "equipe_taille", type: "number", label: { fr: "Nombre de personnes à coordonner", ar: "عدد الأشخاص", en: "Number of people to coordinate" } }, missions("gouvernante")],
};
