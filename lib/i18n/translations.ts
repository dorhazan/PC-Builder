import type { UseCase } from "@/types/pc";

export type Language = "en" | "he" | "es" | "ru" | "fr" | "ar";

export const LANGUAGES: {
  code: Language;
  label: string;
  flag: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "en", label: "English", flag: "🇺🇸", dir: "ltr" },
  { code: "he", label: "עברית", flag: "🇮🇱", dir: "rtl" },
  { code: "es", label: "Español", flag: "🇪🇸", dir: "ltr" },
  { code: "ru", label: "Русский", flag: "🇷🇺", dir: "ltr" },
  { code: "fr", label: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "ar", label: "العربية", flag: "🇸🇦", dir: "rtl" },
];

export type Strings = {
  appName: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  step1: string;
  step1Hint: string;
  step2: string;
  multiHint: string;
  oneSelected: string;
  manySelected: (n: number) => string;
  clear: string;
  build: string;
  rebuild: string;
  startOver: string;
  pickAtLeast: string;
  approxPrices: string;
  yourBuild: string;
  recommendedPC: string;
  total: string;
  compatible: string;
  parts: string;
  hoverDetails: string;
  whereToBuy: string;
  israel: string;
  worldwide: string;
  shipsToIL: string;
  tier: string;
  budget: string;
  getThisBuild: string;
  copyBuild: string;
  copied: string;
  emailBuild: string;
  whatsappAction: string;
  shareBuild: string;
  contactRetailer: string;
  retailerNote: string;
  useCases: { [K in UseCase]: { label: string; description: string } };
  tiers: {
    entry: string;
    mid: string;
    high: string;
    enthusiast: string;
  };
  footer: string;
};

const en: Strings = {
  appName: "PartPicker AI",
  heroTitle: "Build the right PC",
  heroAccent: "for what you do",
  heroDescription:
    "Tell us your use case and your budget. We'll recommend a balanced, compatible build with current 2026 parts and explain every choice.",
  step1: "What will you use it for?",
  step1Hint: "Multi-select supported",
  step2: "What's your budget?",
  multiHint: "Pick at least one. You can pick multiple.",
  oneSelected: "1 use case selected. You can add more.",
  manySelected: (n) => `${n} use cases selected — build will handle all of them`,
  clear: "Clear",
  build: "Build my PC",
  rebuild: "Re-build",
  startOver: "Start over",
  pickAtLeast: "Pick at least one use case to continue",
  approxPrices: "Approximate Israeli market prices",
  yourBuild: "Your build",
  recommendedPC: "Recommended PC",
  total: "Total",
  compatible: "All parts are compatible — verified by the recommender",
  parts: "Parts",
  hoverDetails: "Hover for details",
  whereToBuy: "Where to buy",
  israel: "Israel",
  worldwide: "Worldwide",
  shipsToIL: "ships to IL",
  tier: "tier",
  budget: "Budget",
  getThisBuild: "Get this build",
  copyBuild: "Copy build",
  copied: "Copied!",
  emailBuild: "Email",
  whatsappAction: "WhatsApp",
  shareBuild: "Share",
  contactRetailer: "Or contact a retailer with your build:",
  retailerNote: "We'll copy the build to your clipboard so you can paste it into their contact form.",
  useCases: {
    "gaming-1080p": { label: "Gaming 1080p", description: "Esports and most AAA titles at high settings, 60-144 FPS" },
    "gaming-1440p": { label: "Gaming 1440p", description: "AAA titles at high settings, ray tracing on demanding games" },
    "gaming-4k": { label: "Gaming 4K", description: "AAA titles at max settings, full ray tracing, 60+ FPS" },
    "video-editing": { label: "Video Editing", description: "DaVinci Resolve / Premiere Pro, 4K timelines, color grading" },
    streaming: { label: "Streaming", description: "Live streaming with OBS, simultaneous gaming + encoding" },
    "3d-rendering": { label: "3D Rendering", description: "Blender, Cinema 4D, Maya, GPU-heavy compute workloads" },
    office: { label: "Office", description: "Browsing, documents, video calls, light multitasking" },
  },
  tiers: { entry: "Entry", mid: "Mid", high: "High", enthusiast: "Enthusiast" },
  footer: "Built with Next.js 16, TypeScript, Tailwind, and shadcn/ui. Parts data is curated mid-2026; prices are approximate.",
};

const he: Strings = {
  appName: "PartPicker AI",
  heroTitle: "תבנה את ה-PC הנכון",
  heroAccent: "למה שאתה עושה",
  heroDescription:
    "תגיד לנו מה השימוש ומה התקציב, ונמליץ על בילד מאוזן ותואם עם רכיבים עדכניים מ-2026 - עם הסבר על כל בחירה.",
  step1: "למה תשתמש במחשב?",
  step1Hint: "אפשר לבחור כמה",
  step2: "מה התקציב?",
  multiHint: "בחר לפחות אחד. אפשר לבחור כמה.",
  oneSelected: "שימוש אחד נבחר. אפשר להוסיף עוד.",
  manySelected: (n) => `${n} שימושים נבחרו — הבילד יתמוך בכולם`,
  clear: "נקה",
  build: "בנה לי PC",
  rebuild: "בנה מחדש",
  startOver: "התחל מחדש",
  pickAtLeast: "בחר לפחות שימוש אחד כדי להמשיך",
  approxPrices: "מחירים משוערים בשוק הישראלי",
  yourBuild: "הבילד שלך",
  recommendedPC: "PC מומלץ",
  total: "סה״כ",
  compatible: "כל הרכיבים תואמים — אומת ע״י מנוע ההמלצה",
  parts: "רכיבים",
  hoverDetails: "העבר עכבר לפרטים",
  whereToBuy: "איפה לקנות",
  israel: "ישראל",
  worldwide: "עולמי",
  shipsToIL: "משלוח לישראל",
  tier: "רמה",
  budget: "תקציב",
  getThisBuild: "להזמין את הבילד הזה",
  copyBuild: "העתק מפרט",
  copied: "הועתק!",
  emailBuild: "מייל",
  whatsappAction: "וואטסאפ",
  shareBuild: "שתף",
  contactRetailer: "או צור קשר עם חנות עם המפרט המלא:",
  retailerNote: "המפרט יועתק ללוח כדי שתוכל להדביק בטופס יצירת קשר שלהם.",
  useCases: {
    "gaming-1080p": { label: "גיימינג 1080p", description: "אספורט ורוב כותרי AAA בהגדרות גבוהות, 60-144 FPS" },
    "gaming-1440p": { label: "גיימינג 1440p", description: "כותרי AAA בהגדרות גבוהות, ריי-טרייסינג במשחקים תובעניים" },
    "gaming-4k": { label: "גיימינג 4K", description: "כותרי AAA בהגדרות מלאות, ריי-טרייסינג, 60+ FPS" },
    "video-editing": { label: "עריכת וידאו", description: "DaVinci Resolve / Premiere Pro, 4K, color grading" },
    streaming: { label: "סטרימינג", description: "שידור חי עם OBS, משחק והקלטה במקביל" },
    "3d-rendering": { label: "רנדור 3D", description: "Blender, Cinema 4D, Maya, עומסי GPU כבדים" },
    office: { label: "משרדי", description: "גלישה, מסמכים, שיחות וידאו, ריבוי משימות קל" },
  },
  tiers: { entry: "התחלתי", mid: "אמצעי", high: "גבוה", enthusiast: "אנתוזיאסט" },
  footer: "בנוי עם Next.js 16, TypeScript, Tailwind, ו-shadcn/ui. נתוני רכיבים אמצע-2026; המחירים משוערים.",
};

const es: Strings = {
  appName: "PartPicker AI",
  heroTitle: "Arma la PC correcta",
  heroAccent: "para lo que haces",
  heroDescription:
    "Dinos tu caso de uso y tu presupuesto. Recomendaremos una build balanceada y compatible con piezas de 2026, explicando cada elección.",
  step1: "¿Para qué la vas a usar?",
  step1Hint: "Selección múltiple permitida",
  step2: "¿Cuál es tu presupuesto?",
  multiHint: "Elige al menos uno. Puedes elegir varios.",
  oneSelected: "1 caso de uso seleccionado. Puedes añadir más.",
  manySelected: (n) => `${n} casos seleccionados — la build manejará todos`,
  clear: "Limpiar",
  build: "Armar mi PC",
  rebuild: "Re-armar",
  startOver: "Reiniciar",
  pickAtLeast: "Elige al menos un caso para continuar",
  approxPrices: "Precios aproximados del mercado israelí",
  yourBuild: "Tu build",
  recommendedPC: "PC recomendada",
  total: "Total",
  compatible: "Todas las piezas son compatibles",
  parts: "Piezas",
  hoverDetails: "Pasa el cursor para detalles",
  whereToBuy: "Dónde comprar",
  israel: "Israel",
  worldwide: "Mundial",
  shipsToIL: "envía a IL",
  tier: "nivel",
  budget: "Presupuesto",
  getThisBuild: "Obtener esta build",
  copyBuild: "Copiar build",
  copied: "¡Copiado!",
  emailBuild: "Email",
  whatsappAction: "WhatsApp",
  shareBuild: "Compartir",
  contactRetailer: "O contacta a una tienda con tu build:",
  retailerNote: "Copiaremos la build al portapapeles para que la pegues en su formulario.",
  useCases: {
    "gaming-1080p": { label: "Gaming 1080p", description: "Esports y la mayoría de títulos AAA a 60-144 FPS" },
    "gaming-1440p": { label: "Gaming 1440p", description: "AAA en alto, ray tracing en juegos exigentes" },
    "gaming-4k": { label: "Gaming 4K", description: "AAA al máximo, ray tracing completo, 60+ FPS" },
    "video-editing": { label: "Edición de video", description: "DaVinci / Premiere, 4K, corrección de color" },
    streaming: { label: "Streaming", description: "OBS en vivo, juego + codificación simultáneos" },
    "3d-rendering": { label: "Renderizado 3D", description: "Blender, Cinema 4D, Maya" },
    office: { label: "Oficina", description: "Web, documentos, videollamadas" },
  },
  tiers: { entry: "Entrada", mid: "Medio", high: "Alto", enthusiast: "Entusiasta" },
  footer: "Construido con Next.js 16, TypeScript, Tailwind y shadcn/ui.",
};

const ru: Strings = {
  appName: "PartPicker AI",
  heroTitle: "Соберите правильный ПК",
  heroAccent: "для ваших задач",
  heroDescription:
    "Расскажите про задачи и бюджет. Мы порекомендуем сбалансированную и совместимую сборку из актуальных компонентов 2026 года и объясним каждый выбор.",
  step1: "Для чего вам ПК?",
  step1Hint: "Можно выбрать несколько",
  step2: "Какой у вас бюджет?",
  multiHint: "Выберите хотя бы один. Можно несколько.",
  oneSelected: "Выбран 1 сценарий. Можно добавить ещё.",
  manySelected: (n) => `Выбрано ${n} сценариев — сборка справится со всеми`,
  clear: "Очистить",
  build: "Собрать ПК",
  rebuild: "Пересобрать",
  startOver: "Начать заново",
  pickAtLeast: "Выберите хотя бы один сценарий",
  approxPrices: "Примерные цены на израильском рынке",
  yourBuild: "Ваша сборка",
  recommendedPC: "Рекомендованный ПК",
  total: "Итого",
  compatible: "Все компоненты совместимы",
  parts: "Компоненты",
  hoverDetails: "Наведите курсор",
  whereToBuy: "Где купить",
  israel: "Израиль",
  worldwide: "Мировые",
  shipsToIL: "доставка в IL",
  tier: "уровень",
  budget: "Бюджет",
  getThisBuild: "Заказать сборку",
  copyBuild: "Копировать",
  copied: "Скопировано!",
  emailBuild: "Email",
  whatsappAction: "WhatsApp",
  shareBuild: "Поделиться",
  contactRetailer: "Или свяжитесь с магазином:",
  retailerNote: "Сборка будет скопирована в буфер обмена.",
  useCases: {
    "gaming-1080p": { label: "Игры 1080p", description: "Киберспорт и AAA на высоких, 60-144 FPS" },
    "gaming-1440p": { label: "Игры 1440p", description: "AAA на высоких с трассировкой лучей" },
    "gaming-4k": { label: "Игры 4K", description: "AAA на максималках, полная трассировка, 60+ FPS" },
    "video-editing": { label: "Видеомонтаж", description: "DaVinci / Premiere, 4K, цветокоррекция" },
    streaming: { label: "Стриминг", description: "OBS, одновременная игра и кодирование" },
    "3d-rendering": { label: "3D-рендеринг", description: "Blender, Cinema 4D, Maya" },
    office: { label: "Офис", description: "Браузер, документы, видеозвонки" },
  },
  tiers: { entry: "Базовый", mid: "Средний", high: "Высокий", enthusiast: "Энтузиаст" },
  footer: "Создано на Next.js 16, TypeScript, Tailwind и shadcn/ui.",
};

const fr: Strings = {
  appName: "PartPicker AI",
  heroTitle: "Construisez le bon PC",
  heroAccent: "pour ce que vous faites",
  heroDescription:
    "Dites-nous votre cas d'usage et votre budget. Nous recommanderons une configuration équilibrée et compatible avec des pièces de 2026, en expliquant chaque choix.",
  step1: "À quoi va-t-il servir ?",
  step1Hint: "Sélection multiple possible",
  step2: "Quel est votre budget ?",
  multiHint: "Sélectionnez au moins un. Plusieurs possibles.",
  oneSelected: "1 cas d'usage sélectionné. Vous pouvez en ajouter.",
  manySelected: (n) => `${n} cas d'usage — la configuration les gérera tous`,
  clear: "Effacer",
  build: "Construire mon PC",
  rebuild: "Reconstruire",
  startOver: "Recommencer",
  pickAtLeast: "Sélectionnez au moins un cas d'usage",
  approxPrices: "Prix approximatifs du marché israélien",
  yourBuild: "Votre configuration",
  recommendedPC: "PC recommandé",
  total: "Total",
  compatible: "Toutes les pièces sont compatibles",
  parts: "Pièces",
  hoverDetails: "Survolez pour les détails",
  whereToBuy: "Où acheter",
  israel: "Israël",
  worldwide: "Mondial",
  shipsToIL: "livre en IL",
  tier: "niveau",
  budget: "Budget",
  getThisBuild: "Obtenir cette config",
  copyBuild: "Copier",
  copied: "Copié !",
  emailBuild: "Email",
  whatsappAction: "WhatsApp",
  shareBuild: "Partager",
  contactRetailer: "Ou contactez un revendeur :",
  retailerNote: "La config sera copiée dans votre presse-papiers.",
  useCases: {
    "gaming-1080p": { label: "Jeux 1080p", description: "Esport et titres AAA en haut, 60-144 FPS" },
    "gaming-1440p": { label: "Jeux 1440p", description: "AAA en haut, ray tracing" },
    "gaming-4k": { label: "Jeux 4K", description: "AAA au max, ray tracing complet, 60+ FPS" },
    "video-editing": { label: "Montage vidéo", description: "DaVinci / Premiere, 4K, étalonnage" },
    streaming: { label: "Streaming", description: "OBS, jeu et encodage simultanés" },
    "3d-rendering": { label: "Rendu 3D", description: "Blender, Cinema 4D, Maya" },
    office: { label: "Bureautique", description: "Web, documents, visios" },
  },
  tiers: { entry: "Entrée", mid: "Milieu", high: "Haut", enthusiast: "Passionné" },
  footer: "Construit avec Next.js 16, TypeScript, Tailwind et shadcn/ui.",
};

const ar: Strings = {
  appName: "PartPicker AI",
  heroTitle: "ابنِ الحاسوب المناسب",
  heroAccent: "لاحتياجاتك",
  heroDescription:
    "أخبرنا عن استخدامك وميزانيتك. سنوصي بتجميعة متوازنة ومتوافقة من قطع 2026 مع شرح كل اختيار.",
  step1: "فيم ستستخدمه؟",
  step1Hint: "اختيار متعدد مدعوم",
  step2: "ما ميزانيتك؟",
  multiHint: "اختر واحدًا على الأقل. يمكن اختيار عدة.",
  oneSelected: "تم اختيار حالة واحدة. يمكن إضافة المزيد.",
  manySelected: (n) => `تم اختيار ${n} حالات — التجميعة ستدعمها جميعًا`,
  clear: "مسح",
  build: "ابنِ حاسوبي",
  rebuild: "إعادة البناء",
  startOver: "البدء من جديد",
  pickAtLeast: "اختر حالة استخدام واحدة على الأقل",
  approxPrices: "أسعار تقريبية للسوق الإسرائيلي",
  yourBuild: "تجميعتك",
  recommendedPC: "حاسوب موصى به",
  total: "المجموع",
  compatible: "جميع القطع متوافقة",
  parts: "القطع",
  hoverDetails: "مرر للاطلاع على التفاصيل",
  whereToBuy: "أين تشتري",
  israel: "إسرائيل",
  worldwide: "عالمي",
  shipsToIL: "يشحن إلى IL",
  tier: "مستوى",
  budget: "الميزانية",
  getThisBuild: "احصل على هذه التجميعة",
  copyBuild: "نسخ التجميعة",
  copied: "تم النسخ!",
  emailBuild: "بريد",
  whatsappAction: "واتساب",
  shareBuild: "مشاركة",
  contactRetailer: "أو تواصل مع متجر:",
  retailerNote: "سننسخ التجميعة إلى الحافظة لتلصقها في نموذج التواصل.",
  useCases: {
    "gaming-1080p": { label: "ألعاب 1080p", description: "الألعاب التنافسية وألعاب AAA بإعدادات عالية" },
    "gaming-1440p": { label: "ألعاب 1440p", description: "AAA بإعدادات عالية مع تتبع الأشعة" },
    "gaming-4k": { label: "ألعاب 4K", description: "AAA على أقصى الإعدادات، تتبع أشعة كامل" },
    "video-editing": { label: "تحرير الفيديو", description: "DaVinci / Premiere، 4K، تصحيح ألوان" },
    streaming: { label: "البث المباشر", description: "OBS، لعب وترميز متزامن" },
    "3d-rendering": { label: "التصيير ثلاثي الأبعاد", description: "Blender, Cinema 4D, Maya" },
    office: { label: "مكتبي", description: "تصفح، مستندات، مكالمات فيديو" },
  },
  tiers: { entry: "مبتدئ", mid: "متوسط", high: "متقدم", enthusiast: "احترافي" },
  footer: "مبني بـ Next.js 16, TypeScript, Tailwind, shadcn/ui.",
};

export const STRINGS: Record<Language, Strings> = { en, he, es, ru, fr, ar };

export function getDir(lang: Language): "ltr" | "rtl" {
  return LANGUAGES.find((l) => l.code === lang)?.dir ?? "ltr";
}
