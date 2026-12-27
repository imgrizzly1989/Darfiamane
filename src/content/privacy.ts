import type { L10n, Locale } from "@/lib/domain";
/** Décrit le fonctionnement réel de l'application. À faire relire par un juriste. */
export const PRIVACY: L10n<{ lead: string; items: [string, string][] }> = {
  fr: { lead: "Ce que nous demandons, pourquoi, et comment vous gardez la main.", items: [
    ["Ce que nous recueillons", "Pour une recherche : vos coordonnées, votre ville et la description de votre besoin. Pour une candidature : vos coordonnées, votre expérience, vos compétences, vos disponibilités et, si vous le souhaitez, un CV et une référence."],
    ["Ce que nous ne demandons pas", "Ni nationalité, ni religion, ni situation familiale, ni photographie. Si vous nous transmettez une information sensible dans un message, dites-le-nous et nous la supprimerons."],
    ["Pourquoi", "Traiter votre demande ou votre candidature, organiser les rencontres et suivre les missions. Nous n’utilisons pas vos informations pour de la publicité et nous ne les vendons pas."],
    ["Qui y a accès", "Les membres de notre équipe dont le rôle l’exige. Une famille voit uniquement le parcours professionnel d’un candidat, sans ses coordonnées, tant qu’une rencontre n’est pas convenue."],
    ["Nos prestataires techniques", "Le site et sa base de données sont hébergés par des prestataires spécialisés, qui peuvent se trouver hors du Maroc. Si vous nous écrivez sur WhatsApp, les règles de confidentialité de WhatsApp s’appliquent aussi."],
    ["Les cookies", "Ce site n’utilise aucun cookie publicitaire ni outil de mesure d’audience. Un cookie technique garde votre session ouverte lorsque vous vous connectez à votre espace."],
    ["La sécurité", "Les documents sont conservés dans un espace privé. Les mots de passe sont chiffrés de façon irréversible et les consultations de dossiers sensibles sont enregistrées."],
    ["Vos droits", "Selon la loi 09-08, vous pouvez consulter, corriger ou faire supprimer vos informations, et vous opposer à leur utilisation. Faites la demande depuis votre espace ou écrivez-nous sur WhatsApp."]] },
  ar: { lead: "ما نطلبه ولماذا وكيف يبقى القرار بيدكم.", items: [
    ["ما نجمعه", "بالنسبة للبحث: معلومات الاتصال والمدينة ووصف حاجتكم. بالنسبة للترشيح: معلومات الاتصال والخبرة والكفاءات وأوقات التوفر، وإن رغبتم سيرة ذاتية ومرجع."],
    ["ما لا نطلبه", "لا الجنسية ولا الدين ولا الوضع العائلي ولا الصورة. إذا أرسلتم معلومة حساسة في رسالة فأخبرونا وسنحذفها."],
    ["لماذا", "لمعالجة طلبكم أو ترشيحكم وتنظيم اللقاءات وتتبع المهام. لا نستعمل معلوماتكم للإشهار ولا نبيعها."],
    ["من يطلع عليها", "أعضاء فريقنا الذين تتطلب مهامهم ذلك. لا ترى الأسرة إلا المسار المهني للمرشح دون معلومات الاتصال ما لم يُتفق على لقاء."],
    ["مزودو الخدمات التقنية", "الموقع وقاعدة بياناته مستضافان لدى مزودين متخصصين قد يوجدون خارج المغرب. إذا راسلتمونا على واتساب فقواعد خصوصية واتساب تسري أيضا."],
    ["ملفات الارتباط", "لا يستعمل هذا الموقع أي ملفات إشهارية أو أدوات قياس. ملف تقني واحد يحفظ جلستكم عند الدخول إلى فضائكم."],
    ["الأمان", "تُحفظ الوثائق في فضاء خاص، وكلمات السر مشفرة بشكل لا رجعة فيه، ويُسجل الاطلاع على الملفات الحساسة."],
    ["حقوقكم", "وفق القانون 09-08 يمكنكم الاطلاع على معلوماتكم أو تصحيحها أو حذفها أو الاعتراض على استعمالها، من فضائكم أو عبر واتساب."]] },
  en: { lead: "What we ask for, why, and how you stay in control.", items: [
    ["What we collect", "For a search: your contact details, city and a description of your need. For an application: your contact details, experience, skills and availability and, if you wish, a CV and a reference."],
    ["What we do not ask for", "Nationality, religion, family situation or a photograph. If you send us sensitive information in a message, tell us and we will delete it."],
    ["Why", "To process your request or application, arrange meetings and follow placements. We do not use your information for advertising and we do not sell it."],
    ["Who can see it", "Team members whose role requires it. A family sees only a candidate’s professional background, without contact details, until a meeting is agreed."],
    ["Our technical providers", "The site and its database are hosted by specialised providers, which may be outside Morocco. If you write to us on WhatsApp, WhatsApp’s own privacy rules also apply."],
    ["Cookies", "This site uses no advertising cookies or audience measurement. One technical cookie keeps you signed in to your account."],
    ["Security", "Documents are kept in a private space. Passwords are irreversibly hashed and access to sensitive files is recorded."],
    ["Your rights", "Under Moroccan Law 09-08 you can view, correct or delete your information and object to its use. Ask from your account or write to us on WhatsApp."]] },
};

/** Texte publié à la place de « Les cookies » quand la mesure d'audience est activée (NEXT_PUBLIC_ANALYTICS_SRC) : la page dit toujours ce que le site fait réellement. */
const MEASURED: Record<string, string> = {
  "Les cookies": "Ce site n’utilise aucun cookie publicitaire. Une mesure d’audience sans cookie compte les pages vues et les clics sur nos boutons, sans nom, numéro, message ni réponse de formulaire. Un cookie technique garde votre session ouverte lorsque vous vous connectez à votre espace.",
  "ملفات الارتباط": "لا يستعمل هذا الموقع أي ملفات إشهارية. قياس للزيارات دون ملفات ارتباط يحصي الصفحات المفتوحة والنقر على الأزرار، دون اسم أو رقم أو رسالة أو جواب من الاستمارات. ملف تقني واحد يحفظ جلستكم عند الدخول إلى فضائكم.",
  Cookies: "This site uses no advertising cookies. Cookie-free audience measurement counts page views and clicks on our buttons, with no name, number, message or form answer. One technical cookie keeps you signed in to your account.",
};
export const privacyItems = (l: Locale, measured: boolean) => PRIVACY[l].items.map(([a, b]) => [a, measured ? MEASURED[a] ?? b : b] as const);
