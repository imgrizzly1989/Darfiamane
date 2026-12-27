import { nb } from "@/lib/typo";
import { CITY_NAME, type City, type L10n, type Locale, type Service } from "@/lib/domain";
type QA = { q: string; a: string };
/** Libellés communs aux pages ville et métier + ville. */
export const LOCAL: L10n<{ crumbs: string; home: string; in: (c: City) => string; local: (c: City) => string; org: (c: City) => string; time: string; area: string; money: string; steps: string; stepsLink: string; stepsText: string; wa: string; call: string; faq: (c: City) => string; reads: string; allCities: string; updated: string; sources: string; by: string }> = {
  fr: { crumbs: "Fil d’Ariane", home: "Accueil", in: (c) => `à ${CITY_NAME[c].fr}`, local: (c) => `Ce qui compte à ${CITY_NAME[c].fr}`, org: (c) => `Organiser cette présence à ${CITY_NAME[c].fr}`, time: "Le rythme", area: "Les quartiers et le trajet", money: "Le budget", steps: "De votre demande à la rencontre", stepsLink: "Lire nos critères de sélection", stepsText: "Vous n’avez rien à décider avant d’avoir rencontré la personne.", wa: "Écrire sur WhatsApp", call: "ou appelez le", faq: (c) => `Vos questions sur ${CITY_NAME[c].fr}`, reads: "À lire avant de choisir", allCities: "Dans les autres villes", updated: "Mis à jour le", sources: "Sources", by: "Par l’équipe Darfiamane" },
  ar: { crumbs: "مسار التصفح", home: "الرئيسية", in: (c) => `في ${CITY_NAME[c].ar}`, local: (c) => `ما يهم في ${CITY_NAME[c].ar}`, org: (c) => `تنظيم العمل في ${CITY_NAME[c].ar}`, time: "الإيقاع", area: "الأحياء والتنقل", money: "الميزانية", steps: "من طلبكم إلى اللقاء", stepsLink: "اقرؤوا معايير الاختيار", stepsText: "لا تقررون شيئا قبل لقاء الشخص.", wa: "راسلونا على واتساب", call: "أو اتصلوا على", faq: (c) => `أسئلتكم عن ${CITY_NAME[c].ar}`, reads: "للقراءة قبل الاختيار", allCities: "في المدن الأخرى", updated: "آخر تحديث", sources: "المصادر", by: "فريق دارفيامان" },
  en: { crumbs: "Breadcrumb", home: "Home", in: (c) => `in ${CITY_NAME[c].en}`, local: (c) => `What matters in ${CITY_NAME[c].en}`, org: (c) => `Organising the role in ${CITY_NAME[c].en}`, time: "Working rhythm", area: "Neighbourhoods and commuting", money: "Budget", steps: "From your request to the meeting", stepsLink: "Read how we select staff", stepsText: "You decide nothing before you have met the person.", wa: "Write on WhatsApp", call: "or call", faq: (c) => `Your questions about ${CITY_NAME[c].en}`, reads: "Worth reading first", allCities: "In the other cities", updated: "Updated on", sources: "Sources", by: "By the Darfiamane team" },
};
/** « Trouver une femme de ménage » : l'intention, pour les liens qui mènent des articles aux pages commerciales. */
export const FIND: Record<Service, L10n> = {
  nounou: { fr: "Trouver une nounou", ar: "ابحثوا عن مربية أطفال", en: "Find a nanny" }, menage: { fr: "Trouver une femme de ménage", ar: "ابحثوا عن عاملة منزلية", en: "Find a housekeeper" },
  chauffeur: { fr: "Trouver un chauffeur privé", ar: "ابحثوا عن سائق خاص", en: "Find a private driver" }, cuisine: { fr: "Trouver une cuisinière à domicile", ar: "ابحثوا عن طباخة منزلية", en: "Find a private cook" },
  jardin: { fr: "Trouver un jardinier", ar: "ابحثوا عن بستاني", en: "Find a gardener" }, gouvernante: { fr: "Trouver une gouvernante", ar: "ابحثوا عن مدبرة منزل", en: "Find a house manager" },
};
export const findIn = (l: Locale, s: Service, c: City) => `${FIND[s][l]} ${LOCAL[l].in(c)}`;

const FAQ: Record<City, L10n<QA[]>> = {
  casablanca: {
    fr: [
      { q: "Dans quels quartiers de Casablanca cherchez-vous du personnel ?", a: "Dans toute la ville, d’Anfa et Aïn Diab à Maârif, Racine, Gauthier, Bourgogne, Oasis, Californie, au CIL et à Sidi Maârouf, ainsi qu’à Aïn Sebaâ. Bouskoura et Dar Bouazza sont des communes voisines : la recherche y tient compte du transport." },
      { q: "Combien de temps faut-il pour trouver quelqu’un ?", a: "Nous ne donnons pas de délai avant de connaître le métier, les horaires et le quartier. Une demande complète avance plus vite. Au premier échange, nous vous disons ce qui est réaliste." },
      { q: "Peut-on chercher deux personnes en même temps ?", a: "Oui, par exemple une nounou et une femme de ménage. Indiquez-le dans le message. Écrivez deux missions distinctes : les confondre est la première source de tension." }],
    ar: [
      { q: "ما الأحياء التي يشملها بحثكم في الدار البيضاء؟", a: "كل المدينة، من أنفا وعين الذئاب إلى المعاريف وراسين وغوتييه وبوركون والوازيس وكاليفورنيا وسيدي معروف وعين السبع. وبوسكورة ودار بوعزة مدينتان مجاورتان نأخذ فيهما التنقل بعين الاعتبار." },
      { q: "كم يستغرق البحث؟", a: "لا نعطي أجلا قبل معرفة المهنة والمواعيد والحي. الطلب الكامل يتقدم أسرع، ونقول لكم بصراحة ما هو ممكن منذ أول محادثة." },
      { q: "هل يمكن البحث عن شخصين في الوقت نفسه؟", a: "نعم، مثلا مربية أطفال وعاملة منزلية. اذكروا ذلك في الرسالة واكتبوا مهمتين منفصلتين، فالخلط بينهما أول سبب للتوتر." }],
    en: [
      { q: "Which areas of Casablanca do you cover?", a: "The whole city, from Anfa and Aïn Diab to Maârif, Racine, Gauthier, Bourgogne, Oasis, Californie, CIL, Sidi Maârouf and Aïn Sebaâ. Bouskoura and Dar Bouazza are neighbouring towns, so we factor in transport." },
      { q: "How long does a search take?", a: "We do not quote a timescale before knowing the role, hours and area. A complete request moves faster, and we tell you what is realistic in the first conversation." },
      { q: "Can you communicate in English?", a: "Yes, you can write to us in English, French or Arabic. If the person working in your home must also speak English, say so in your request, because it changes the search." }],
  },
  rabat: {
    fr: [
      { q: "Travaillez-vous aussi à Salé, Témara et Harhoura ?", a: "Oui, ces villes voisines font partie des environs de Rabat que nous pouvons étudier. Donnez l’adresse approximative : le passage du Bouregreg ou de la rocade change l’heure d’arrivée." },
      { q: "Pouvez-vous respecter les règles d’une résidence officielle ?", a: "Oui, si elles nous sont transmises avant la recherche : accès, tenue, confidentialité, papiers demandés à l’entrée. Pour des protocoles particuliers, l’offre Privilege commence par une consultation privée." },
      { q: "Que faire si mon affectation est de courte durée ?", a: "Dites-le dès le départ. La personne doit savoir si le poste dure un an ou cinq. Cela permet de choisir un contrat adapté et de préparer la fin de mission avec respect." }],
    ar: [
      { q: "هل تشمل خدمتكم سلا وتمارة والهرهورة؟", a: "نعم، يمكننا دراسة الطلبات في هذه المدن المجاورة للرباط. اذكروا العنوان التقريبي، لأن عبور أبي رقراق أو الطريق المداري يغير وقت الوصول." },
      { q: "هل تراعون قواعد الإقامات الرسمية؟", a: "نعم إذا توصلنا بها قبل البحث: الدخول واللباس والسرية والوثائق المطلوبة. وللبروتوكولات الخاصة، تبدأ خدمة Privilege باستشارة خاصة." },
      { q: "ماذا لو كانت إقامتنا في الرباط قصيرة؟", a: "أخبرونا بذلك منذ البداية. من حق الشخص أن يعرف هل يدوم العمل سنة أم خمس سنوات، وهذا يساعد على اختيار العقد المناسب." }],
    en: [
      { q: "Do you cover Salé, Témara and Harhoura?", a: "Yes, we can consider requests in these towns around Rabat. Give an approximate address, because crossing the Bouregreg or the ring road changes arrival times." },
      { q: "Can you follow embassy or official residence rules?", a: "Yes, if we receive them before the search starts: access, dress, confidentiality and documents required at the gate. For specific protocols, Privilege begins with a private consultation." },
      { q: "Our posting is short. Is that a problem?", a: "No, but say so at the start. The person deserves to know whether the job lasts one year or five, and it helps you choose the right contract and prepare a fair ending." }],
  },
  marrakech: {
    fr: [
      { q: "Pouvez-vous chercher tout le personnel d’une villa à Marrakech ?", a: "Oui. Commencez par le socle : entretien et jardin. Ajoutez ensuite la cuisine, la conduite ou la garde d’enfants selon vos périodes de présence. Une mission écrite par personne évite les doublons." },
      { q: "Intervenez-vous en dehors de la ville ?", a: "Nous étudions les demandes dans la Palmeraie, à Targa et le long des routes de l’Ourika, de Casablanca et d’Amizmiz. La question du transport ou du logement se règle avant celle du salaire." },
      { q: "Gérez-vous des maisons d’hôtes ou des locations ?", a: "Non. Nous cherchons du personnel pour des foyers et des résidences privées. L’exploitation touristique relève d’autres règles et d’autres prestataires." }],
    ar: [
      { q: "هل يمكنكم البحث عن طاقم فيلا كامل في مراكش؟", a: "نعم. ابدؤوا بالأساس: العناية بالبيت والحديقة. ثم أضيفوا الطبخ أو السياقة أو رعاية الأطفال حسب فترات حضوركم، مع مهمة مكتوبة لكل شخص." },
      { q: "هل تعملون خارج المدينة؟", a: "ندرس الطلبات في النخيل وتاركة وعلى طرق أوريكا والدار البيضاء وأمزميز. ونناقش النقل أو السكن قبل الأجر." },
      { q: "هل تدبرون دور الضيافة أو الكراء السياحي؟", a: "لا. نبحث عن عاملين للبيوت والإقامات الخاصة. أما النشاط السياحي فله قواعد أخرى ومهنيون آخرون." }],
    en: [
      { q: "Can you find the whole staff for a villa in Marrakech?", a: "Yes. Start with the core, housekeeping and garden, then add a cook, a driver or a nanny depending on when you are there. One written job description per person avoids overlap." },
      { q: "Do you work outside the city?", a: "We consider requests in the Palmeraie, Targa and along the Ourika, Casablanca and Amizmiz roads. Transport or accommodation is settled before salary." },
      { q: "Do you manage guesthouses or rentals?", a: "No. We look for staff for private homes and residences. Running tourist accommodation follows other rules and calls for other providers." }],
  },
  tanger: {
    fr: [
      { q: "Je vis en Europe : puis-je tout organiser à distance ?", a: "Oui, la demande, les échanges et une première rencontre peuvent se faire à distance. Prévoyez quand même un moment sur place avant de confier durablement vos clés ou vos enfants." },
      { q: "Quand faut-il s’y prendre pour l’été ?", a: "Au printemps si possible. Vous gardez du temps pour rencontrer plusieurs personnes, vérifier des références et prévoir une solution de remplacement." },
      { q: "Travaillez-vous vers Achakar et le Cap Spartel ?", a: "Oui, nous étudions ces demandes, comme celles de Malabata, Boubana ou de la Vieille Montagne. Les taxis y sont plus rares : le transport du personnel doit être prévu." }],
    ar: [
      { q: "نعيش في أوروبا، هل يمكن تنظيم كل شيء عن بعد؟", a: "نعم، يمكن تقديم الطلب والتواصل وإجراء اللقاء الأول عن بعد. لكن خصصوا وقتا للقاء في البيت قبل تسليم المفاتيح أو ترك الأطفال." },
      { q: "متى نبدأ التحضير للصيف؟", a: "في الربيع إن أمكن. يبقى لديكم وقت للقاء عدة أشخاص والتحقق من المراجع وإيجاد بديل." },
      { q: "هل تشمل خدمتكم أشقار ورأس سبارتيل؟", a: "نعم، ندرس هذه الطلبات كما في ملاباطا وبوبانة والجبل الكبير. سيارات الأجرة قليلة هناك، فيجب التخطيط لتنقل العاملين." }],
    en: [
      { q: "We live in Europe. Can everything be arranged remotely?", a: "Yes, the request, the conversations and a first meeting can happen remotely. Still plan time on site before handing over keys or leaving children in someone’s care." },
      { q: "When should we start for the summer?", a: "In spring if possible. You keep time to meet several people, check references and prepare a back-up." },
      { q: "Do you cover Achakar and Cap Spartel?", a: "Yes, we consider these requests, as well as Malabata, Boubana and the Old Mountain. Taxis are scarcer there, so staff transport must be planned." }],
  },
};
/** Page Services : aider à choisir le bon métier avant de choisir une personne. */
const CHOICES: L10n<{ title: string; items: QA[] }> = {
  fr: { title: "Quel métier pour quel besoin ?", items: [
    { q: "Une seule personne peut-elle tout faire ?", a: "Rarement bien. Le ménage et la cuisine simple se combinent si les heures sont comptées. La garde d’un bébé et l’entretien complet d’une maison se gênent : pendant que l’une avance, l’autre attend." },
    { q: "Par quel métier commencer ?", a: "Par celui qui vous coûte le plus de temps ou d’inquiétude. Pour une famille, c’est souvent la garde ou le ménage. Pour une villa fermée une partie de l’année, c’est l’entretien et le jardin." },
    { q: "Temps plein, temps partiel ou logé ?", a: "Additionnez les heures réelles d’une semaine. En dessous de trois jours, le temps partiel suffit généralement. Le logement se justifie par la distance ou des horaires décalés, et suppose une vraie chambre." },
    { q: "Faut-il choisir entre Signature et Privilege ?", a: "Pas tout de suite. Signature répond aux besoins de la vie courante. Privilege s’adresse aux résidences qui ont des protocoles, plusieurs employés ou une exigence de confidentialité renforcée. Un conseiller peut vous orienter." }] },
  ar: { title: "أي مهنة لأي حاجة؟", items: [
    { q: "هل يستطيع شخص واحد القيام بكل شيء؟", a: "نادرا ما ينجح ذلك. يمكن الجمع بين التنظيف والطبخ البسيط إذا حُسبت الساعات. أما رعاية رضيع مع العناية الكاملة بالبيت فمهمتان تعطل إحداهما الأخرى." },
    { q: "بأي مهنة نبدأ؟", a: "بالمهنة التي تأخذ منكم أكبر وقت أو تسبب لكم أكبر قلق. بالنسبة للأسرة تكون غالبا رعاية الأطفال أو التنظيف، وبالنسبة لفيلا مغلقة جزءا من السنة تكون العناية بالبيت والحديقة." },
    { q: "دوام كامل أم جزئي أم مع الإقامة؟", a: "اجمعوا الساعات الحقيقية لأسبوع واحد. أقل من ثلاثة أيام يكفيها عادة دوام جزئي. أما الإقامة فيبررها البعد أو المواعيد المبكرة، وتتطلب غرفة حقيقية." },
    { q: "هل علينا الاختيار بين Signature و Privilege؟", a: "ليس الآن. Signature للحياة اليومية، و Privilege للإقامات التي لها بروتوكولات أو عدة عاملين أو حاجة إلى سرية أكبر. يستطيع المستشار توجيهكم." }] },
  en: { title: "Which role for which need?", items: [
    { q: "Can one person do everything?", a: "Rarely well. Housekeeping and simple cooking can be combined if the hours are counted. Caring for a baby and looking after a whole house get in each other’s way: while one moves forward, the other waits." },
    { q: "Which role should we start with?", a: "The one that costs you the most time or worry. For a family it is often childcare or housekeeping. For a villa closed part of the year, it is upkeep and the garden." },
    { q: "Full time, part time or live-in?", a: "Add up the real hours in one week. Below three days, part time is generally enough. Live-in makes sense because of distance or unusual hours, and requires a proper bedroom." },
    { q: "Do we have to choose between Signature and Privilege?", a: "Not yet. Signature covers everyday needs. Privilege is for residences with house protocols, several staff or stronger confidentiality requirements. An adviser can guide you." }] },
};
/** Page À propos : ce que nous faisons, et ce qui reste votre décision. Rien ici qui ne figure déjà dans nos engagements publiés. */
const ROLES: L10n<{ title: string; items: [string, string][] }> = {
  fr: { title: "Notre rôle, et le vôtre", items: [
    ["Ce que nous faisons", "Nous écoutons votre besoin, nous l’écrivons avec vous, nous étudions des parcours et nous contactons les références avec l’accord des personnes. Nous vous présentons ensuite celles qui correspondent."],
    ["Ce qui reste votre décision", "Vous rencontrez, vous posez vos questions, vous choisissez. Le prix et les conditions vous sont remis par écrit avant tout engagement."],
    ["Où nous travaillons", "À Casablanca, Rabat, Marrakech et Tanger, en français, en arabe et en anglais."]] },
  ar: { title: "دورنا ودوركم", items: [
    ["ما نقوم به", "ننصت إلى حاجتكم ونكتبها معكم، وندرس المسارات المهنية، ونتصل بالمراجع بموافقة أصحابها. ثم نقدم لكم الأشخاص الذين يناسبون بيتكم."],
    ["ما يبقى قراركم", "تلتقون بهم وتطرحون أسئلتكم وتختارون. ونسلمكم السعر والشروط كتابة قبل أي التزام."],
    ["أين نعمل", "في الدار البيضاء والرباط ومراكش وطنجة، بالعربية والفرنسية والإنجليزية."]] },
  en: { title: "Our role, and yours", items: [
    ["What we do", "We listen to your need, write it down with you, study people’s experience and contact references with their consent. We then introduce those who fit."],
    ["What stays your decision", "You meet, ask your questions and choose. Price and terms are given to you in writing before any commitment."],
    ["Where we work", "In Casablanca, Rabat, Marrakech and Tangier, in French, Arabic and English."]] },
};
export const cityQuestions = (l: Locale, c: City) => nb(l, FAQ[c][l]), choose = (l: Locale) => nb(l, CHOICES[l]), role = (l: Locale) => nb(l, ROLES[l]);
