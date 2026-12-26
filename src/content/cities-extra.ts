import type { City, Locale, Service } from "@/lib/domain";
import type { CS } from "./cities";
/** Pages service + ville en arabe et en anglais, rédigées en complément de cities.ts. */
export const CITY_SERVICE_EXTRA: Partial<Record<Locale, Partial<Record<City, Partial<Record<Service, CS>>>>>> = {
  ar: {
    casablanca: {
      menage: { lead: "هواء البحر وغبار الأوراش والنوافذ الواسعة: للعناية بالبيوت في الدار البيضاء خصوصياتها.", points: [
        { t: "رطوبة المحيط", b: "قرب عين الذئاب أو دار بوعزة، تحتاج التهوية والخزائن وتجفيف الغسيل إلى عناية خاصة. أخبرونا بالغرف الحساسة." },
        { t: "شقة أو فيلا", b: "غالبا ما تكفي بضعة أنصاف أيام منظمة لشقة. أما فيلا في أنفا أو كاليفورنيا أو بوسكورة، فيستحق الدوام الكامل النقاش عندما يضاف الغسيل والفضاء الخارجي." },
        { t: "مسألة التنقل", b: "النقل العمومي نحو بوسكورة ودار بوعزة قليل في الصباح الباكر. العمل مع الإقامة أو نقل متفق عليه يجنبكم تأخيرات كثيرة." }] },
      chauffeur: { lead: "السياقة في الدار البيضاء تعني التوقع: الأوقات والأشغال وحال الملتقيات.", points: [
        { t: "توقع المسارات", b: "نطلب من المرشحين وصف مسار حقيقي، مثل الانتقال من أنفا إلى كازانيرشور صباح الاثنين، والحلول البديلة لديهم." },
        { t: "مطار محمد الخامس", b: "إذا كنتم تسافرون كثيرا فأخبرونا. تتبع الرحلات والاستقبال والمواعيد الليلية أمور يجب أن تدرج في المهمة." },
        { t: "الانتظار", b: "قد ينتظر السائق طويلا بين موعدين. اتفقوا مسبقا على فترات الراحة ومكان الانتظار، احتراما له وحفاظا على سلامتكم." }] },
    },
    rabat: { nounou: { lead: "تستقبل الرباط أسرا كثيرة التنقل، تسجل أطفالها في المدرسة وتبحث بسرعة عن الاستقرار.", points: [
      { t: "لغات البيت", b: "أخبرونا باللغة التي ستتحدث بها المربية مع الطفل، وتلك التي ستتحدث بها معكم. قد تختلفان، وهذا يغير البحث." },
      { t: "القادمون الجدد", b: "إذا كنتم حديثي الاستقرار، تساعدكم المربية أيضا على معرفة الحي: طبيب الأطفال والحديقة والحضانة." },
      { t: "الخروج من المدرسة", b: "تختلف المواعيد بين مدارس السويسي وأكدال وحي الرياض. أرسلوا لنا الجدول الكامل، بما فيه يوم الأربعاء." }] } },
    marrakech: {
      menage: { lead: "تادلاكت وزليج وأفنية مفتوحة: العناية ببيت في مراكش لا تُرتجل.", points: [
        { t: "مواد محلية", b: "تتضرر التادلاكت من المواد الحمضية، وللصابون البلدي استعمالاته. اسألوا المرشحة كيف تنظف الحمام، فجوابها يكشف الكثير." },
        { t: "الغبار والأفنية", b: "يُنظف الرياض من الأعلى إلى الأسفل كل يوم، بينما تناسب فيلا النخيل العناية بالتناوب حسب الفضاءات." },
        { t: "الإقامات الثانوية", b: "في غيابكم، تجنبكم الزيارة المنتظمة المفاجآت: الماء والتهوية والملابس. وعند عودتكم تجدون البيت جاهزا." }] },
      cuisine: { lead: "طباخة للأسرة أو طباخ خاص لفترة إقامة: الطلبان موجودان في مراكش ولا يتشابهان.", points: [
        { t: "الطبخ اليومي", b: "لأسرة تقيم في تاركة أو جليز، ابحثوا عن الانتظام: قوائم الأسبوع والسوق وطبخ بسيط ومتقن." },
        { t: "استقبال الضيوف", b: "عشرة أشخاص على العشاء وثلاثة أنظمة غذائية وخدمة في الشرفة: يتطلب ذلك خبرة في الكميات، وأحيانا مساعدة في التقديم." },
        { t: "الحرارة والنظافة", b: "لا تتسامح سلسلة التبريد مع حر الصيف. التخزين ونقل المشتريات والبوفيهات الخارجية جزء من التقييم." }] },
    },
    tanger: {
      nounou: { lead: "في طنجة تتبع طلبات كثيرة إيقاع الصيف وعودة الأسر المقيمة في أوروبا.", points: [
        { t: "من أجل الصيف", b: "إذا كنتم ستصلون في يوليوز فابدأوا البحث في الربيع. يمكنكم لقاء عدة مرشحات عن بعد، وسيتعرف الطفل على وجه مألوف عند الوصول." },
        { t: "اللغات", b: "الدارجة أو الفرنسية أو الإسبانية، وأحيانا الهولندية أو الإنجليزية: أخبرونا بما يتحدثه الطفل فعلا كل يوم." },
        { t: "الشاطئ", b: "يتطلب الخروج إلى البحر بين ملاباطا وأشقار يقظة وقواعد مكتوبة. وضحوا إن كان بإمكان المربية الذهاب وحدها مع الطفل." }] },
      menage: { lead: "تدخل ريح الشرقي من كل مكان، والبيوت الفارغة تحتفظ برطوبتها بسرعة.", points: [
        { t: "الريح والرطوبة", b: "تتأثر النوافذ والشرفات والخزائن. العناية المنتظمة أفضل من تنظيف كبير مرة في السنة." },
        { t: "قبل وصولكم", b: "التهوية وغسل الملابس والتحقق من الماء وملء الثلاجة: اكتبوا هذه القائمة مرة واحدة وستفيدكم كل صيف." },
        { t: "المفاتيح", b: "عندما يكون البيت فارغا، يجب توثيق تسليم المفاتيح والزيارات. اتفقوا على من يدخل ومتى وكيف يتم إخباركم." }] },
    },
  },
  en: {
    casablanca: { nounou: { lead: "In Casablanca a nanny often starts her day before you do, and finishes after the traffic.", points: [
      { t: "Hours that allow for traffic", b: "If you get home from Sidi Maârouf at 7 pm, a 6.30 finish will cause trouble in the first week. Agree on the real handover time, not the ideal one." },
      { t: "School and activities", b: "Tell us where the school is and how to get there: on foot, by taxi or with a chauffeur. Walking two children along a busy street takes particular experience." },
      { t: "Apartment living", b: "In a flat in Gauthier or Racine, plan a daily outing to the park or the corniche. It is a skill in itself, worth raising at interview." }] } },
    marrakech: {
      menage: { lead: "Tadelakt, zellige, open patios: looking after a Marrakech house is not improvised.", points: [
        { t: "Local materials", b: "Acidic products damage tadelakt, and black soap has its proper uses. Ask a candidate how she cleans a shower: the answer tells you a great deal." },
        { t: "Dust and patios", b: "A riad is cleaned from top to bottom every day. A villa in the Palmeraie suits a rotation by area." },
        { t: "Second homes", b: "While you are away, regular visits prevent surprises with water, ventilation and linen. When you return, the house is open and ready." }] },
      nounou: { lead: "Childcare in Marrakech follows two rhythms: the school year, and the holidays.", points: [
        { t: "The heat", b: "From June to September, outings happen early or late in the day. An experienced nanny plans indoor time for the hottest hours and keeps an eye on hydration." },
        { t: "The pool", b: "If your home has a pool, watching the water is the first rule of the role. We raise it at interview, and a barrier remains essential." },
        { t: "A stay of a few weeks", b: "For holidays, tell us as early as you can and mention evenings out. A video call before you arrive reassures everyone, above all your child." }] },
    },
    tanger: { menage: { lead: "The east wind gets in everywhere, and empty houses quickly hold on to their damp.", points: [
      { t: "Wind and damp", b: "Woodwork, terraces and wardrobes all suffer. Regular care works better than one big clean a year." },
      { t: "Before you arrive", b: "Air the rooms, wash the linen, check the water, fill the fridge: write the list once and it will serve you every summer." },
      { t: "Keys", b: "For an unoccupied house, key handovers and visits should be recorded. Agree who goes in, when, and how you are told." }] } },
  },
};
