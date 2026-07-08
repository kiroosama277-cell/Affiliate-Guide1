// Affiliate Academy - Curriculum data (15 stages, AR + EN)
// Each stage has: id, title, subtitle, illustration type, objectives, body sections, steps, glossary, quiz

export type Lang = "ar" | "en";
export type Localized = Record<Lang, string>;

export interface QuizQuestion {
  q: Localized;
  options: Localized[];
  correct: number; // index
  explain: Localized;
}

export interface BodySection {
  heading: Localized;
  body: Localized[];
}

export interface Stage {
  id: string;
  index: number;
  title: Localized;
  subtitle: Localized;
  icon: string; // lucide icon name
  illustration:
    | "welcome"
    | "affFlow"
    | "account"
    | "dashboard"
    | "channels"
    | "commission"
    | "reports"
    | "withdraw"
    | "conditions"
    | "emailChange"
    | "demo"
    | "mistakes"
    | "support"
    | "faq"
    | "exam";
  objectives: Localized[];
  sections: BodySection[];
  steps: Localized[];
  glossary?: { term: Localized; def: Localized }[];
  quiz: QuizQuestion[];
}

export const stages: Stage[] = [
  // 1 ── Welcome
  {
    id: "welcome",
    index: 0,
    title: { ar: "ترحيب", en: "Welcome" },
    subtitle: {
      ar: "ابدأ رحلتك في عالم التسويق بالعمولة",
      en: "Begin your affiliate marketing journey",
    },
    icon: "Sparkles",
    illustration: "welcome",
    objectives: [
      { ar: "تفهم فكرة المنصة وكيف تستخدمها", en: "Understand the platform idea and how to use it" },
      { ar: "تتعرف على مراحل الرحلة الخمس عشرة", en: "Recognize the 15 stages of the journey" },
      { ar: "تعرف كيف يتم قياس تقدمك", en: "Know how your progress is tracked" },
    ],
    sections: [
      {
        heading: { ar: "ما هذه المنصة؟", en: "What is this platform?" },
        body: [
          {
            ar: "Affiliate Academy هي منصة تعليمية تفاعلية صُممت خصيصاً للمسوّقين الجدد (Affiliates). الهدف هو أخذك من الصفر وحتى القدرة على العمل بشكل مستقل، دون الحاجة لقراءة ملفات PDF طويلة أو انتظار ردود الدعم.",
            en: "Affiliate Academy is an interactive learning platform built for new affiliates. The goal is to take you from zero to fully independent, without reading long PDFs or waiting on support replies.",
          },
          {
            ar: "كل مرحلة تحتوي على شرح مرئي، خطوات عملية، واختبار قصير. لا يمكنك الانتقال للمرحلة التالية قبل إنهاء الحالية، وهذا يضمن أنك بنتِ أساساً متيناً قبل التقدم.",
            en: "Every stage has a visual explanation, practical steps, and a short quiz. You can't jump ahead—this ensures you build a solid foundation before moving forward.",
          },
        ],
      },
      {
        heading: { ar: "كيف تستخدم المنصة؟", en: "How to use it" },
        body: [
          {
            ar: "استخدم القائمة الجانبية للتنقل بين المراحل المفتوحة. شريط التقدم في الأعلى يوضح نسبة إنجازك. يمكنك تفعيل الوضع الليلي وتبديل اللغة في أي وقت من الشريط العلوي.",
            en: "Use the sidebar to navigate between unlocked stages. The progress bar at the top shows your completion. Toggle dark mode or switch language anytime from the top bar.",
          },
        ],
      },
    ],
    steps: [
      { ar: "اضغط زر «ابدأ التعلّم» للانتقال للمرحلة الثانية", en: "Tap «Start Learning» to move to stage 2" },
      { ar: "أكمل كل اختبار قصير بنسبة 70% على الأقل لفتح المرحلة التالية", en: "Pass each short quiz with at least 70% to unlock the next stage" },
      { ar: "راجع أي مرحلة في أي وقت من القائمة الجانبية", en: "Review any stage anytime from the sidebar" },
    ],
    quiz: [
      {
        q: { ar: "كم عدد مراحل الرحلة التعليمية؟", en: "How many stages are in the journey?" },
        options: [
          { ar: "10 مراحل", en: "10 stages" },
          { ar: "15 مرحلة", en: "15 stages" },
          { ar: "20 مرحلة", en: "20 stages" },
          { ar: "5 مراحل", en: "5 stages" },
        ],
        correct: 1,
        explain: { ar: "الرحلة مكوّنة من 15 مرحلة من الترحيب حتى الاختبار النهائي", en: "There are 15 stages from welcome to final exam" },
      },
      {
        q: { ar: "ما النسبة المطلوبة لاجتياز الاختبار؟", en: "What score is required to pass a quiz?" },
        options: [
          { ar: "50%", en: "50%" },
          { ar: "60%", en: "60%" },
          { ar: "70%", en: "70%" },
          { ar: "90%", en: "90%" },
        ],
        correct: 2,
        explain: { ar: "تحتاج إلى 70% على الأقل لفتح المرحلة التالية", en: "You need at least 70% to unlock the next stage" },
      },
    ],
  },

  // 2 ── What is Affiliate
  {
    id: "what-is-affiliate",
    index: 1,
    title: { ar: "ما هو الـ Affiliate؟", en: "What is an Affiliate?" },
    subtitle: {
      ar: "شرح مبسّط لفكرة التسويق بالعمولة",
      en: "A simple explanation of affiliate marketing",
    },
    icon: "Network",
    illustration: "affFlow",
    objectives: [
      { ar: "تعريف التسويق بالعمولة بوضوح", en: "Define affiliate marketing clearly" },
      { ar: "تفهم كيف تُحسب العمولة", en: "Understand how commission is calculated" },
      { ar: "تميّز بين اللاعب والمعلن والأفيلييت", en: "Distinguish player, advertiser, and affiliate" },
      { ar: "تعرف مصادر أرباحك", en: "Know your earning sources" },
    ],
    sections: [
      {
        heading: { ar: "الفكرة باختصار", en: "The idea in short" },
        body: [
          {
            ar: "الـ Affiliate هو شخص يروّج لخدمة أو منتج عبر رابط خاص به. كل لاعب يسجّل عبر هذا الرابط يصبح مرتبطاً بالأفيلييت، وعندما يحقق اللاعب إيرادات للشركة، يحصل الأفيلييت على نسبة عمولة محددة.",
            en: "An affiliate promotes a service or product using a unique link. Every player who registers through that link is tied to the affiliate. When that player generates revenue for the company, the affiliate earns a percentage commission.",
          },
          {
            ar: "هذا النظام يربح فيه الجميع: الشركة تحصل على لاعبين جدد، الأفيلييت يربح عمولة، واللاعب يستفيد من البروموكود.",
            en: "Everyone wins: the company gets new players, the affiliate earns commission, and the player benefits from a promo code.",
          },
        ],
      },
      {
        heading: { ar: "الفرق بين اللاعب والمعلن والأفيلييت", en: "Player vs Advertiser vs Affiliate" },
        body: [
          {
            ar: "اللاعب (Player) هو المستخدم النهائي الذي يلعب أو يستخدم الخدمة. المعلن (Advertiser) هو الشركة أو المنصة التي تقدّم الخدمة. الأفيلييت (Affiliate) هو الشخص الوسيط الذي يجلب اللاعبين عبر التسويق.",
            en: "The player is the end user who plays or uses the service. The advertiser is the company behind the service. The affiliate is the middle-person who brings players through marketing.",
          },
        ],
      },
    ],
    steps: [
      { ar: "سجّل كـ Affiliate واحصل على رابط وبروموكود خاصين بك", en: "Register as an affiliate and get a unique link + promo code" },
      { ar: "روّج لرابطك عبر القنوات المناسبة (تتعلمها في المرحلة 5)", en: "Promote your link through suitable channels (stage 5)" },
      { ar: "كل لاعب يسجّل عبر رابطك يُحتسب لك", en: "Every player who registers through your link is attributed to you" },
      { ar: "تابع أرباحك من صفحة Reports ثم اسحبها", en: "Track earnings in Reports, then withdraw them" },
    ],
    glossary: [
      {
        term: { ar: "Affiliate", en: "Affiliate" },
        def: { ar: "الشريك الذي يروّج للخدمة مقابل عمولة", en: "A partner who promotes the service for a commission" },
      },
      {
        term: { ar: "Player", en: "Player" },
        def: { ar: "المستخدم النهائي الذي يستخدم الخدمة", en: "The end user who uses the service" },
      },
      {
        term: { ar: "Commission", en: "Commission" },
        def: { ar: "نسبة من الإيرادات تُدفع للأفيلييت", en: "A revenue share paid to the affiliate" },
      },
    ],
    quiz: [
      {
        q: { ar: "من هو الـ Affiliate؟", en: "Who is the affiliate?" },
        options: [
          { ar: "اللاعب الذي يلعب", en: "The player who plays" },
          { ar: "الشركة المالكة للخدمة", en: "The company that owns the service" },
          { ar: "الشريك الذي يروّج للخدمة مقابل عمولة", en: "The partner who promotes for commission" },
          { ar: "موظف الدعم الفني", en: "A support agent" },
        ],
        correct: 2,
        explain: { ar: "الأفيلييت هو الوسيط الذي يجلِب اللاعبين مقابل عمولة", en: "The affiliate is the middle-person who brings players for a commission" },
      },
      {
        q: { ar: "كيف تُربط اللاعب بالأفيلييت؟", en: "How is a player linked to an affiliate?" },
        options: [
          { ar: "عبر عنوان IP", en: "Via IP address" },
          { ar: "عبر رابط الإحالة (Referral Link)", en: "Via the referral link" },
          { ar: "عبر البريد الإلكتروني فقط", en: "Via email only" },
          { ar: "عشوائياً", en: "Randomly" },
        ],
        correct: 1,
        explain: { ar: "اللاعب يُحتسب للأفيلييت عند التسجيل عبر referral link", en: "A player is attributed when they register via the referral link" },
      },
      {
        q: { ar: "متى يحصل الأفيلييت على العمولة؟", en: "When does the affiliate earn commission?" },
        options: [
          { ar: "عند تسجيل اللاعب فقط", en: "On registration only" },
          { ar: "عندما يحقق اللاعب إيرادات للشركة", en: "When the player generates revenue" },
          { ar: "كل شهر تلقائياً", en: "Automatically every month" },
          { ar: "عند طلب الدعم", en: "On support request" },
        ],
        correct: 1,
        explain: { ar: "العمولة تُحتسب بناءً على الإيرادات الفعلية للاعب", en: "Commission is based on actual player revenue" },
      },
    ],
  },

  // 3 ── Create Affiliate Account
  {
    id: "create-account",
    index: 2,
    title: { ar: "إنشاء حساب Affiliate", en: "Create an Affiliate Account" },
    subtitle: {
      ar: "خطوات التسجيل الكاملة",
      en: "The complete registration flow",
    },
    icon: "UserPlus",
    illustration: "account",
    objectives: [
      { ar: "تعرف البيانات المطلوبة للتسجيل", en: "Know the data required for sign-up" },
      { ar: "تفهم أهمية البريد والهاتف الصحيحين", en: "Understand why correct email & phone matter" },
      { ar: "تختار اسم بروموكود قوي", en: "Pick a strong promo code name" },
    ],
    sections: [
      {
        heading: { ar: "البيانات المطلوبة", en: "Required information" },
        body: [
          {
            ar: "التسجيل يتطلب بيانات صحيحة وكاملة لأنها ستُستخدم لاحقاً للتواصل ولتحويل الأرباح. أي خطأ قد يؤخر تفعيل حسابك أو منعك من سحب الأموال.",
            en: "Registration requires accurate and complete data—it will be used for communication and payouts. Errors can delay activation or block withdrawals.",
          },
        ],
      },
      {
        heading: { ar: "اختيار البريد الإلكتروني", en: "Choosing your email" },
        body: [
          {
            ar: "استخدم بريداً احترافياً تصل إليه دائماً. تجنّب البريدات المؤقتة لأنها ستمنعك من استعادة كلمة المرور أو استلام إشعارات الدفع. يُفضّل بريد مثل Gmail أو بريد عملك الخاص.",
            en: "Use a professional email you can always access. Avoid temporary emails—they block password recovery and payment alerts. Prefer Gmail or your work email.",
          },
        ],
      },
      {
        heading: { ar: "اسم البروموكود", en: "Promo code name" },
        body: [
          {
            ar: "البروموكود هو ما يكتبه اللاعب عند التسجيل ليُحتسب لك. اختر اسماً قصيراً، سهل التذكر، ومرتبط بعلامتك (مثل WELCOME10 أو اسمك). تجنّب الرموز الغريبة والمسافات.",
            en: "The promo code is what players enter at registration to attribute them to you. Pick a short, memorable name tied to your brand (e.g. WELCOME10 or your name). Avoid weird symbols and spaces.",
          },
        ],
      },
    ],
    steps: [
      { ar: "افتح صفحة التسجيل واملأ الاسم الكامل، البريد، ورقم الهاتف", en: "Open the sign-up page and fill name, email, and phone" },
      { ar: "اختر اسم بروموكود فريد وقوي", en: "Choose a unique, strong promo code" },
      { ar: "اقرأ الشروط ووافق عليها", en: "Read and accept the terms" },
      { ar: "تحقق من بريدك لتفعيل الحساب", en: "Check your email to activate the account" },
      { ar: "استلم بيانات الحساب (Affiliate ID + Promo Code + Referral Link)", en: "Receive your account info (Affiliate ID + Promo Code + Referral Link)" },
    ],
    quiz: [
      {
        q: { ar: "أي بريد يُفضّل استخدامه عند التسجيل؟", en: "Which email should you use?" },
        options: [
          { ar: "بريد مؤقت 10 دقائق", en: "A 10-minute temp email" },
          { ar: "بريد احترافي تصل إليه دائماً مثل Gmail", en: "A professional email you always access, like Gmail" },
          { ar: "بريد صديقك", en: "Your friend's email" },
          { ar: "لا يهم", en: "Doesn't matter" },
        ],
        correct: 1,
        explain: { ar: "البريد الاحترافي يضمن استلام الإشعارات واستعادة الحساب", en: "A professional email ensures you receive alerts and can recover the account" },
      },
      {
        q: { ar: "ما هو البروموكود؟", en: "What is a promo code?" },
        options: [
          { ar: "كلمة مرور الحساب", en: "Account password" },
          { ar: "كود يكتبه اللاعب عند التسجيل ليُحتسب لك", en: "A code players enter at registration to be attributed to you" },
          { ar: "كود خصم للشركة", en: "A discount code for the company" },
          { ar: "رابط الموقع", en: "The website URL" },
        ],
        correct: 1,
        explain: { ar: "البروموكود هو معرّف الأفيلييت الذي يكتبه اللاعب", en: "The promo code is the affiliate identifier players enter" },
      },
    ],
  },

  // 4 ── Dashboard Tour
  {
    id: "dashboard",
    index: 3,
    title: { ar: "لوحة التحكم", en: "Dashboard Tour" },
    subtitle: {
      ar: "تعرف على كل أجزاء لوحة التحكم",
      en: "Get to know every part of the dashboard",
    },
    icon: "LayoutDashboard",
    illustration: "dashboard",
    objectives: [
      { ar: "تتعرف على الأقسام السبعة للوحة التحكم", en: "Recognize the 7 sections of the dashboard" },
      { ar: "تعرف وظيفة كل قسم", en: "Know each section's purpose" },
      { ar: "تجد معلوماتك الأساسية بسرعة", en: "Find your core info quickly" },
    ],
    sections: [
      {
        heading: { ar: "Dashboard", en: "Dashboard" },
        body: [
          {
            ar: "الصفحة الرئيسية للوحة. تعرض ملخصاً سريعاً: إجمالي الأرباح، عدد اللاعبين، آخر الأنشطة، وإحصائيات هذا الشهر.",
            en: "The dashboard home. Shows a quick summary: total earnings, player count, recent activity, and this month's stats.",
          },
        ],
      },
      {
        heading: { ar: "Affiliate ID & Promo Code", en: "Affiliate ID & Promo Code" },
        body: [
          {
            ar: "معرّف رقمي فريد لحسابك (Affiliate ID)، واسم البروموكود الذي يستخدمه اللاعبون عند التسجيل. كلاهما موجود في أعلى اللوحة ويمكن نسخه بضغطة واحدة.",
            en: "A unique numeric ID for your account, and the promo code name players use at registration. Both are at the top of the panel and copyable with one click.",
          },
        ],
      },
      {
        heading: { ar: "Referral Link", en: "Referral Link" },
        body: [
          {
            ar: "الرابط الذي تروّج له. كل لاعب يدخل عبره يُحتسب لك تلقائياً. انسخه وشاركه في حملاتك التسويقية.",
            en: "The link you promote. Every player who lands through it is attributed to you automatically. Copy it and use it in your marketing campaigns.",
          },
        ],
      },
      {
        heading: { ar: "Reports", en: "Reports" },
        body: [
          {
            ar: "تقارير مفصّلة عن أدائك: عدد اللاعبين، FTD، الأرباح، العمولات. سنتعمق فيها في المرحلة السابعة.",
            en: "Detailed performance reports: player count, FTD, earnings, commissions. We'll go deep in stage 7.",
          },
        ],
      },
      {
        heading: { ar: "Finance", en: "Finance" },
        body: [
          {
            ar: "كل ما يخص أموالك: الرصيد الحالي، سجل السحوبات، العمولات قيد الانتظار (Hold)، وحالة آخر طلب سحب.",
            en: "Everything about your money: current balance, withdrawal history, pending commissions (Hold), and last withdrawal status.",
          },
        ],
      },
      {
        heading: { ar: "Support", en: "Support" },
        body: [
          {
            ar: "زِر لفتح تذكرة دعم أو الدخول إلى Telegram. تتعلم أنواع الدعم في المرحلة 13.",
            en: "Opens a ticket or Telegram support. You'll learn support types in stage 13.",
          },
        ],
      },
    ],
    steps: [
      { ar: "افتح لوحة التحكم باستخدام بيانات حسابك", en: "Open the dashboard with your credentials" },
      { ar: "انسخ Affiliate ID و Promo Code و Referral Link واحفظها في مكان آمن", en: "Copy your Affiliate ID, Promo Code, Referral Link and store them safely" },
      { ar: "تصفّح Reports و Finance لتتعوّد على الواجهة", en: "Browse Reports and Finance to get used to the UI" },
    ],
    glossary: [
      { term: { ar: "Affiliate ID", en: "Affiliate ID" }, def: { ar: "معرّف رقمي فريد لحسابك", en: "Unique numeric account ID" } },
      { term: { ar: "Promo Code", en: "Promo Code" }, def: { ar: "كود يسجّل به اللاعبون", en: "Code players register with" } },
      { term: { ar: "Referral Link", en: "Referral Link" }, def: { ar: "رابطك التسويقي الخاص", en: "Your unique marketing link" } },
    ],
    quiz: [
      {
        q: { ar: "أين تجد رابطك التسويقي الخاص؟", en: "Where do you find your marketing link?" },
        options: [
          { ar: "Reports", en: "Reports" },
          { ar: "Referral Link في أعلى اللوحة", en: "Referral Link at the top of the panel" },
          { ar: "Finance", en: "Finance" },
          { ar: "Support", en: "Support" },
        ],
        correct: 1,
        explain: { ar: "رابط الإحالة موجود في أعلى اللوحة ويمكن نسخه مباشرة", en: "The referral link is at the top of the panel and copyable" },
      },
      {
        q: { ar: "ما الذي يعرضه قسم Finance؟", en: "What does the Finance section show?" },
        options: [
          { ar: "عدد زوار الموقع", en: "Website visitor count" },
          { ar: "الرصيد، السحوبات، والعمولات قيد الانتظار", en: "Balance, withdrawals, and pending commissions" },
          { ar: "قنوات التسويق", en: "Marketing channels" },
          { ar: "إعدادات الحساب", en: "Account settings" },
        ],
        correct: 1,
        explain: { ar: "Finance يختص بأموالك: الرصيد، السحوبات، Hold", en: "Finance is about money: balance, withdrawals, Hold" },
      },
      {
        q: { ar: "ما وظيفة قسم Reports؟", en: "What does Reports do?" },
        options: [
          { ar: "فتح تذاكر الدعم", en: "Open support tickets" },
          { ar: "تقارير الأداء: اللاعبين، FTD، الأرباح", en: "Performance reports: players, FTD, earnings" },
          { ar: "إنشاء بروموكود جديد", en: "Create a new promo code" },
          { ar: "تغيير كلمة المرور", en: "Change password" },
        ],
        correct: 1,
        explain: { ar: "Reports يعرض أداءك التفصيلي", en: "Reports shows your detailed performance" },
      },
    ],
  },

  // 5 ── Marketing Methods
  {
    id: "marketing",
    index: 4,
    title: { ar: "كيفية التسويق", en: "How to Market" },
    subtitle: {
      ar: "أفضل القنوات والممارسات",
      en: "Top channels & best practices",
    },
    icon: "Megaphone",
    illustration: "channels",
    objectives: [
      { ar: "تتعرف على 8 قنوات تسويقية فعّالة", en: "Learn 8 effective marketing channels" },
      { ar: "تفهم مميزات وعيوب كل قناة", en: "Understand pros & cons of each" },
      { ar: "تختار القناة المناسبة لجمهورك", en: "Pick the channel that fits your audience" },
    ],
    sections: [
      {
        heading: { ar: "Social Media", en: "Social Media" },
        body: [
          {
            ar: "Facebook مناسبة للمجموعات والصفحات، Telegram للقنوات النشطة، TikTok للمحتوى القصير الفيروسي، Instagram للريلز والستوري، YouTube للشروحات الطويلة. كل منصة لها جمهور وطريقة مختلفة.",
            en: "Facebook works for groups and pages, Telegram for active channels, TikTok for viral short videos, Instagram for reels & stories, YouTube for long-form tutorials. Each platform has a different audience and style.",
          },
        ],
      },
      {
        heading: { ar: "Website & SEO", en: "Website & SEO" },
        body: [
          {
            ar: "إنشاء موقع يحتوي مقالات تربح بها زواراً مجانيين من جوجل. SEO يعني تحسين الموقع ليظهر في النتائج الأولى. يحتاج وقتاً لكنه يولّد ترافيك مستداماً.",
            en: "Build a website with articles to earn free traffic from Google. SEO means optimizing the site to rank at the top. It takes time but generates sustainable traffic.",
          },
        ],
      },
      {
        heading: { ar: "Paid Ads", en: "Paid Ads" },
        body: [
          {
            ar: "إعلانات مدفوعة عبر Facebook Ads أو Google Ads أو TikTok Ads. تُسرّع النتائج لكنها تحتاج ميزانية وخبرة. ابدأ بميزانية صغيرة، اختبر، ثم وسّع ما ينجح.",
            en: "Paid ads via Facebook Ads, Google Ads, or TikTok Ads. They accelerate results but need budget and skill. Start small, test, then scale what works.",
          },
        ],
      },
    ],
    steps: [
      { ar: "اختر قناة واحدة أو اثنتين للبدء، لا تشتت نفسك", en: "Pick one or two channels to start—don't spread thin" },
      { ar: "ابنِ محتوى أصلي يخدم جمهورك قبل البيع", en: "Build original content that serves your audience before selling" },
      { ar: "استخدم البروموكود في كل محتوى لتسهيل التسجيل", en: "Use your promo code in every piece of content to ease registration" },
      { ar: "قِس أداء كل قناة عبر Reports وتخلّي عن الضعيف", en: "Measure each channel via Reports and drop the weak ones" },
    ],
    quiz: [
      {
        q: { ar: "أي قناة مناسبة للمحتوى القصير الفيروسي؟", en: "Which channel fits viral short content?" },
        options: [
          { ar: "YouTube", en: "YouTube" },
          { ar: "TikTok", en: "TikTok" },
          { ar: "Website SEO", en: "Website SEO" },
          { ar: "Telegram", en: "Telegram" },
        ],
        correct: 1,
        explain: { ar: "TikTok مبنية للفيديوهات القصيرة الفيروسية", en: "TikTok is built for short viral videos" },
      },
      {
        q: { ar: "ما هي فائدة SEO؟", en: "What's the benefit of SEO?" },
        options: [
          { ar: "ترافيك مدفوع فوري", en: "Instant paid traffic" },
          { ar: "ترافيك مجاني ومستدام من محركات البحث", en: "Free, sustainable traffic from search engines" },
          { ar: "زيادة عدد الموظفين", en: "More employees" },
          { ar: "تخفيض العمولة", en: "Lower commission" },
        ],
        correct: 1,
        explain: { ar: "SEO يجلب زواراً مجانيين على المدى الطويل", en: "SEO brings free visitors over the long term" },
      },
      {
        q: { ar: "ما الخطأ الأكبر عند البدء بالتسويق؟", en: "What's the biggest beginner mistake?" },
        options: [
          { ar: "استخدام البروموكود", en: "Using a promo code" },
          { ar: "التشتت على كل القنوات دفعة واحدة", en: "Spreading across all channels at once" },
          { ar: "تحليل الأداء", en: "Analyzing performance" },
          { ar: "البدء بميزانية صغيرة", en: "Starting with a small budget" },
        ],
        correct: 1,
        explain: { ar: "ابدأ بقناة أو اثنتين وأتقنهما قبل التوسع", en: "Master one or two channels before expanding" },
      },
    ],
  },

  // 6 ── Commission System
  {
    id: "commission",
    index: 5,
    title: { ar: "احتساب العمولة", en: "Commission System" },
    subtitle: {
      ar: "FTD، Active Players، Hold، Net Revenue",
      en: "FTD, Active Players, Hold, Net Revenue",
    },
    icon: "Coins",
    illustration: "commission",
    objectives: [
      { ar: "تفهم معنى FTD وكيف يُحتسب", en: "Understand FTD and how it's counted" },
      { ar: "تعرف الفرق بين Active Player وغيره", en: "Distinguish Active Player from others" },
      { ar: "تفهم فترة Hold ولماذا توجد", en: "Understand Hold and why it exists" },
      { ar: "تعرف كيف تحسب عمولتك النهائية", en: "Know how your final commission is calculated" },
    ],
    sections: [
      {
        heading: { ar: "FTD (First Time Deposit)", en: "FTD (First Time Deposit)" },
        body: [
          {
            ar: "أول إيداع حقيقي يقوم به اللاعب. لحظة حدوث FTD يُحتسب اللاعب كـ «Active» ويبدأ احتساب العمولة. عدد FTD هو مؤشر أدائك الأساسي.",
            en: "The first real deposit a player makes. Once FTD happens the player is marked «Active» and commission starts accruing. FTD count is your core KPI.",
          },
        ],
      },
      {
        heading: { ar: "Active Players", en: "Active Players" },
        body: [
          {
            ar: "اللاعبون الذين قاموا بـ FTD وأنفقوا فعلياً خلال الفترة. ليس كل من سجّل يُحسب—المهم من أنفق.",
            en: "Players who FTD'd and actually spent during the period. Not every sign-up counts—only spenders.",
          },
        ],
      },
      {
        heading: { ar: "Net Revenue", en: "Net Revenue" },
        body: [
          {
            ar: "إجمالي الإيرادات من اللاعب بعد خصم المكافآت والرسوم. العمولة تُحسب كنسبة من Net Revenue وليس من الإيراد الإجمالي.",
            en: "Total revenue from the player after deducting bonuses and fees. Commission is a percentage of Net Revenue, not gross.",
          },
        ],
      },
      {
        heading: { ar: "Hold", en: "Hold" },
        body: [
          {
            ar: "فترة احتجاز العمولة (عادة أسبوعين إلى شهر) للتأكد من عدم ردّ المبالغ (Chargeback) أو وجود احتيال. بعد انتهاء Hold تصبح العمولة متاحة للسحب.",
            en: "A holding period (usually 2–4 weeks) to verify no chargebacks or fraud. After Hold expires, the commission becomes withdrawable.",
          },
        ],
      },
    ],
    steps: [
      { ar: "راقب FTD أسبوعياً من Reports", en: "Track FTD weekly from Reports" },
      { ar: "اعرف أن العمولة = Net Revenue × نسبتك", en: "Know commission = Net Revenue × your rate" },
      { ar: "انتظر انتهاء فترة Hold قبل طلب السحب", en: "Wait for Hold to expire before requesting a withdrawal" },
      { ar: "اعمل على رفع Active Players لا مجرد التسجيلات", en: "Focus on Active Players, not just sign-ups" },
    ],
    glossary: [
      { term: { ar: "FTD", en: "FTD" }, def: { ar: "أول إيداع حقيقي للاعب", en: "Player's first real deposit" } },
      { term: { ar: "Active Player", en: "Active Player" }, def: { ar: "لاعب أنفق فعلياً بعد FTD", en: "A player who spent after FTD" } },
      { term: { ar: "Net Revenue", en: "Net Revenue" }, def: { ar: "الإيراد بعد الخصومات", en: "Revenue after deductions" } },
      { term: { ar: "Hold", en: "Hold" }, def: { ar: "فترة احتجاز العمولة للتأكد من صحتها", en: "Holding period to verify commission" } },
    ],
    quiz: [
      {
        q: { ar: "ماذا يعني FTD؟", en: "What does FTD mean?" },
        options: [
          { ar: "First Time Deposit — أول إيداع", en: "First Time Deposit" },
          { ar: "First Time Daily", en: "First Time Daily" },
          { ar: "Free Time Deposit", en: "Free Time Deposit" },
          { ar: "Full Time Deposit", en: "Full Time Deposit" },
        ],
        correct: 0,
        explain: { ar: "FTD = First Time Deposit، أول إيداع حقيقي للاعب", en: "FTD = First Time Deposit, the player's first real deposit" },
      },
      {
        q: { ar: "على ماذا تُحسب العمولة؟", en: "What is commission based on?" },
        options: [
          { ar: "عدد التسجيلات", en: "Number of sign-ups" },
          { ar: "Net Revenue بعد الخصومات", en: "Net Revenue after deductions" },
          { ar: "عدد النقرات", en: "Click count" },
          { ar: "حجم الترافيك", en: "Traffic volume" },
        ],
        correct: 1,
        explain: { ar: "العمولة نسبة من Net Revenue وليس الإجمالي", en: "Commission is a percentage of Net Revenue, not gross" },
      },
      {
        q: { ar: "لماذا توجد فترة Hold؟", en: "Why does Hold exist?" },
        options: [
          { ar: "لتأخير دفعك", en: "To delay your payment" },
          { ar: "للتأكد من عدم وجود chargeback أو احتيال", en: "To verify no chargebacks or fraud" },
          { ar: "لتقليل العمولة", en: "To reduce commission" },
          { ar: "لا توجد فائدة", en: "No purpose" },
        ],
        correct: 1,
        explain: { ar: "Hold فترة أمان للشركة والأفيلييت معاً", en: "Hold is a safety period for both parties" },
      },
    ],
  },

  // 7 ── Player Reports
  {
    id: "reports",
    index: 6,
    title: { ar: "تقارير اللاعبين", en: "Player Reports" },
    subtitle: {
      ar: "كيف تقرأ تقاريرك بثقة",
      en: "How to read your reports with confidence",
    },
    icon: "BarChart3",
    illustration: "reports",
    objectives: [
      { ar: "تتعلم اختيار نطاق التاريخ الصحيح", en: "Learn to pick the right date range" },
      { ar: "تفهم كل عمود في التقرير", en: "Understand every column" },
      { ar: "تستخرج القرارات من البيانات", en: "Extract decisions from data" },
    ],
    sections: [
      {
        heading: { ar: "اختيار التاريخ وGenerate Report", en: "Date pick & Generate Report" },
        body: [
          {
            ar: "حدّد نطاق التاريخ (يوم/أسبوع/شهر/مخصص)، ثم اضغط Generate Report. التقرير يُبنى فورياً ويعرض كل البيانات ضمن هذا النطاق. كن دقيقاً في النطاق لتجنب الخلط.",
            en: "Pick a date range (day/week/month/custom), then hit Generate Report. The report builds instantly with all data in that range. Be precise to avoid confusion.",
          },
        ],
      },
      {
        heading: { ar: "أعمدة التقرير", en: "Report columns" },
        body: [
          {
            ar: "عدد اللاعبين: إجمالي المسجّلين. FTD: عدد من أودع. الأرباح (Gross): الإيراد الإجمالي. العمولات (Commission): نصيبك. Net Revenue: الأساس الذي تُحسب عليه العمولة.",
            en: "Players: total sign-ups. FTD: depositors count. Gross: gross revenue. Commission: your share. Net Revenue: the base commission is calculated on.",
          },
        ],
      },
    ],
    steps: [
      { ar: "افتح Reports واختر النطاق الزمني المطلوب", en: "Open Reports and pick the date range" },
      { ar: "اضغط Generate Report", en: "Click Generate Report" },
      { ar: "راجع عدد اللاعبين و FTD لقياس جودة الترافيك", en: "Review players & FTD to gauge traffic quality" },
      { ar: "قارن الأرباح والعمولات بين الفترات", en: "Compare earnings & commissions across periods" },
    ],
    quiz: [
      {
        q: { ar: "ما الخطوة الأولى بعد فتح Reports؟", en: "What's the first step after opening Reports?" },
        options: [
          { ar: "طلب السحب مباشرة", en: "Request a withdrawal immediately" },
          { ar: "اختيار نطاق التاريخ ثم Generate Report", en: "Pick a date range then Generate Report" },
          { ar: "تغيير البروموكود", en: "Change the promo code" },
          { ar: "إغلاق الصفحة", en: "Close the page" },
        ],
        correct: 1,
        explain: { ar: "التقرير يحتاج نطاق تاريخ ثم زر Generate", en: "Reports need a date range then Generate" },
      },
      {
        q: { ar: "ما الفرق بين Players و FTD؟", en: "Difference between Players & FTD?" },
        options: [
          { ar: "لا فرق", en: "No difference" },
          { ar: "Players = المسجلون، FTD = من أودع فعلاً", en: "Players = sign-ups, FTD = actual depositors" },
          { ar: "FD = العمولة، Players = الرصيد", en: "FD = commission, Players = balance" },
          { ar: "كلاهما نفس الشيء", en: "Same thing" },
        ],
        correct: 1,
        explain: { ar: "Players عدّاد تسجيل، FTD عدّاد إيداع فعلي", en: "Players counts sign-ups, FTD counts actual deposits" },
      },
    ],
  },

  // 8 ── Withdrawal
  {
    id: "withdraw",
    index: 7,
    title: { ar: "سحب الأرباح", en: "Withdraw Earnings" },
    subtitle: {
      ar: "طريقتان: حساب اللاعب أو محفظة Crypto",
      en: "Two methods: Player account or Crypto wallet",
    },
    icon: "Wallet",
    illustration: "withdraw",
    objectives: [
      { ar: "تعرف طريقتي السحب المتاحتين", en: "Know the two withdrawal methods" },
      { ar: "تتعلم كيف تفتح تذكرة سحب صحيحة", en: "Learn to open a correct withdrawal ticket" },
      { ar: "تفهم موعد نزول الأرباح", en: "Understand payout timing" },
    ],
    sections: [
      {
        heading: { ar: "الطريقة الأولى: Player Account", en: "Method 1: Player Account" },
        body: [
          {
            ar: "تُحوّل أرباحك إلى حساب لاعب مرتبط بك. سريعة لكنها تتطلب أن يكون لديك حساب لاعب نشط. مناسبة لمن يستخدم الأرباح في اللعب أو التحويل الداخلي.",
            en: "Earnings transfer to a linked player account. Fast but requires an active player account. Suited for those who reinvest or transfer internally.",
          },
        ],
      },
      {
        heading: { ar: "الطريقة الثانية: Crypto Wallet", en: "Method 2: Crypto Wallet" },
        body: [
          {
            ar: "تُحوّل الأرباح إلى محفظة USDT (TRC20 أو BEP20 حسب السياسة). دقيقة وآمنة وتعمل عالمياً. تأكد من إدخال العنوان الصحيح لتجنب فقدان الأموال.",
            en: "Earnings go to a USDT wallet (TRC20 or BEP20 per policy). Fast, secure, works globally. Double-check the address to avoid losing funds.",
          },
        ],
      },
      {
        heading: { ar: "آلية التذكرة", en: "Ticket workflow" },
        body: [
          {
            ar: "كل سحب يتم عبر تذكرة Support. تكتب الطلب، ترفق Affiliate ID، تحدد Player ID أو عنوان المحفظة، ثم تنتظر الموافقة. عادة يستغرق الأمر من 24 إلى 72 ساعة.",
            en: "Every withdrawal goes through a Support ticket. Write the request, attach Affiliate ID, specify Player ID or wallet address, then await approval. Usually takes 24–72 hours.",
          },
        ],
      },
    ],
    steps: [
      { ar: "افتح Support واختر نوع التذكرة: Withdrawal", en: "Open Support and pick Withdrawal ticket type" },
      { ar: "اكتب طلبك بوضوح واذكر المبلغ", en: "Write a clear request stating the amount" },
      { ar: "أدخل Affiliate ID", en: "Enter Affiliate ID" },
      { ar: "أدخل Player ID (للطريقة 1) أو عنوان المحفظة (للطريقة 2)", en: "Enter Player ID (method 1) or wallet address (method 2)" },
      { ar: "انتظر الموافقة (24–72 ساعة عادة)", en: "Await approval (typically 24–72h)" },
    ],
    quiz: [
      {
        q: { ar: "ما الطريقتان المتاحتان للسحب؟", en: "Which two withdrawal methods exist?" },
        options: [
          { ar: "PayPal وبطاقة بنكية", en: "PayPal & bank card" },
          { ar: "Player Account أو Crypto Wallet", en: "Player Account or Crypto Wallet" },
          { ar: "شيك ونقد", en: "Cheque & cash" },
          { ar: "تحويل بنكي فقط", en: "Bank transfer only" },
        ],
        correct: 1,
        explain: { ar: "الطريقتان: حساب لاعب أو محفظة كريبتو", en: "Methods: player account or crypto wallet" },
      },
      {
        q: { ar: "كيف تطلب السحب؟", en: "How do you request a withdrawal?" },
        options: [
          { ar: "بضغطة زر مباشرة", en: "With one direct click" },
          { ar: "عبر فتح تذكرة Support", en: "By opening a Support ticket" },
          { ar: "بالإيميل فقط", en: "By email only" },
          { ar: "لا يمكن طلب السحب", en: "Can't be requested" },
        ],
        correct: 1,
        explain: { ar: "السحب يتم عبر تذكرة دعم", en: "Withdrawals go through a support ticket" },
      },
      {
        q: { ar: "ما المدة المتوقعة للموافقة؟", en: "Expected approval time?" },
        options: [
          { ar: "5 دقائق", en: "5 minutes" },
          { ar: "24 إلى 72 ساعة", en: "24 to 72 hours" },
          { ar: "أسبوعان", en: "Two weeks" },
          { ar: "3 ثواني", en: "3 seconds" },
        ],
        correct: 1,
        explain: { ar: "عادة 24–72 ساعة", en: "Typically 24–72 hours" },
      },
    ],
  },

  // 9 ── Withdrawal Conditions
  {
    id: "conditions",
    index: 8,
    title: { ar: "شروط السحب", en: "Withdrawal Conditions" },
    subtitle: {
      ar: "الحد الأدنى، عدد اللاعبين، المواعيد",
      en: "Minimums, player count, schedules",
    },
    icon: "CheckCircle2",
    illustration: "conditions",
    objectives: [
      { ar: "تعرف الحد الأدنى للسحب", en: "Know the minimum withdrawal" },
      { ar: "تفهم شرط عدد اللاعبين", en: "Understand the player count requirement" },
      { ar: "تعرف مواعيد السحب واحتساب العمولة", en: "Know payout & commission schedules" },
    ],
    sections: [
      {
        heading: { ar: "الحد الأدنى للسحب", en: "Minimum withdrawal" },
        body: [
          {
            ar: "لا يمكن طلب سحب بأقل من الحد الأدنى المحدد (يُعرض في صفحة Finance). هذا يقلل من عدد التذاكر الصغيرة ويُسرّع معالجة السحوبات الكبيرة.",
            en: "You can't request a withdrawal below the minimum (shown in Finance). This reduces tiny tickets and speeds up larger withdrawals.",
          },
        ],
      },
      {
        heading: { ar: "عدد اللاعبين المطلوب", en: "Required player count" },
        body: [
          {
            ar: "يتطلب السحب الأول عادةً عدداً أدنى من FTD (مثلاً 3–5 لاعبين FTD). هذا لمنع الإساءة وضمان جودة الترافيك قبل تحويل الأموال.",
            en: "First withdrawal usually requires a minimum FTD count (e.g. 3–5 FTDs). This prevents abuse and verifies traffic quality before payout.",
          },
        ],
      },
      {
        heading: { ar: "مواعيد السحب واحتساب العمولة", en: "Payout & commission schedule" },
        body: [
          {
            ar: "السحوبات تُعالج في أيام محددة من الشهر (مثلاً يومي 15 و30). العمولة تُحتسب بعد انتهاء فترة Hold. خطط لطلبك قبل الموعد بيومين لتجنب التأخير.",
            en: "Withdrawals process on specific days (e.g. 15th & 30th). Commission is counted after Hold expires. Request 2 days early to avoid missing the cycle.",
          },
        ],
      },
    ],
    steps: [
      { ar: "تأكد أن رصيدك ≥ الحد الأدنى", en: "Verify your balance ≥ minimum" },
      { ar: "تأكد أن لديك عدد FTD كافٍ", en: "Confirm you have enough FTDs" },
      { ar: "تأكد أن العمولة خرجت من Hold", en: "Confirm commission exited Hold" },
      { ar: "افتح التذكرة قبل موعد السحب بيومين", en: "Open the ticket 2 days before the payout day" },
    ],
    quiz: [
      {
        q: { ar: "ماذا يحدث إذا كان رصيدك أقل من الحد الأدنى؟", en: "If balance is below the minimum?" },
        options: [
          { ar: "يُسمح بالسحب", en: "Withdrawal allowed" },
          { ar: "لا يمكن طلب السحب", en: "Can't request a withdrawal" },
          { ar: "يُخصم من رصيدك", en: "Deducted from your balance" },
          { ar: "لا شيء", en: "Nothing" },
        ],
        correct: 1,
        explain: { ar: "الحد الأدنى إلزامي", en: "Minimum is mandatory" },
      },
      {
        q: { ar: "لماذا يُشترط عدد FTD أدنى؟", en: "Why a minimum FTD count?" },
        options: [
          { ar: "لتأخير الدفع", en: "To delay payment" },
          { ar: "لمنع الإساءة وضمان جودة الترافيك", en: "To prevent abuse and verify traffic quality" },
          { ar: "لرفع العمولة", en: "To raise commission" },
          { ar: "بدون سبب", en: "No reason" },
        ],
        correct: 1,
        explain: { ar: "الشرط يحمي النظام من الإساءة", en: "The rule protects the system from abuse" },
      },
    ],
  },

  // 10 ── Change Email
  {
    id: "email-change",
    index: 9,
    title: { ar: "تغيير البريد الإلكتروني", en: "Change Email" },
    subtitle: {
      ar: "كيف تطلب تغيير بريد حسابك",
      en: "How to request an email change",
    },
    icon: "MailCog",
    illustration: "emailChange",
    objectives: [
      { ar: "تعرف آلية تغيير البريد", en: "Know the email-change mechanism" },
      { ar: "تجهّز البيانات المطلوبة", en: "Prepare required data" },
      { ar: "تتابع الطلب مع الدعم", en: "Follow up with support" },
    ],
    sections: [
      {
        heading: { ar: "لماذا لا يمكن التغيير من اللوحة مباشرة؟", en: "Why can't you change it from the panel?" },
        body: [
          {
            ar: "البريد مرتبط بأمان الحساب وسجلوب السحب. لتجنب الاختراق، لا يُسمح بتغييره ذاتياً. التغيير يتم عبر الدعم بطلب رسمي.",
            en: "Email is tied to account security and the withdrawal flow. To prevent hijacking, self-service change is disabled. Email changes go through support via a formal request.",
          },
        ],
      },
      {
        heading: { ar: "البيانات المطلوبة", en: "Required data" },
        body: [
          {
            ar: "البريد القديم، البريد الجديد، Affiliate ID، رقم الهاتف المسجّل، وسبب التغيير. كلما كانت البيانات أوضح، كان التغيير أسرع.",
            en: "Old email, new email, Affiliate ID, registered phone, and the reason. Clearer data = faster change.",
          },
        ],
      },
    ],
    steps: [
      { ar: "افتح Support واختر نوع التذكرة: Email Change", en: "Open Support and pick Email Change ticket" },
      { ar: "أدخل البريد القديم والجديد", en: "Enter old & new email" },
      { ar: "أدخل Affiliate ID ورقم الهاتف المسجّل", en: "Enter Affiliate ID & registered phone" },
      { ar: "اكتب سبب التغيير بإيجاز", en: "Briefly state the reason" },
      { ar: "تابع التذكرة حتى التأكيد", en: "Follow the ticket until confirmed" },
    ],
    quiz: [
      {
        q: { ar: "هل يمكن تغيير البريد ذاتياً من اللوحة؟", en: "Can you self-change email?" },
        options: [
          { ar: "نعم بضغطة زر", en: "Yes, one click" },
          { ar: "لا، يجب عبر Support", en: "No, via Support" },
          { ar: "نعم إذا دفعت رسوماً", en: "Yes, for a fee" },
          { ar: "لا يمكن تغييره إطلاقاً", en: "Never changeable" },
        ],
        correct: 1,
        explain: { ar: "لأسباب أمنية، التغيير عبر Support فقط", en: "For security, change is via Support only" },
      },
    ],
  },

  // 11 ── Demo Account
  {
    id: "demo",
    index: 10,
    title: { ar: "حساب تجريبي (Demo)", en: "Demo Account" },
    subtitle: {
      ar: "كيف تحصل عليه وتستخدمه",
      en: "How to get and use it",
    },
    icon: "FlaskConical",
    illustration: "demo",
    objectives: [
      { ar: "تعرف شروط الحصول على Demo", en: "Know demo eligibility" },
      { ar: "تتعلم طريقة طلبه وإعادة شحنه", en: "Learn to request & top up" },
      { ar: "تفهم المتطلبات للحفاظ عليه", en: "Understand requirements to keep it" },
    ],
    sections: [
      {
        heading: { ar: "ما هو حساب Demo؟", en: "What is a demo account?" },
        body: [
          {
            ar: "حساب لاعب برصيد تجريبي تستخدمه لتجربة الخدمة قبل التسويق لها، أو لإنتاج محتوى تجريبي لحملاتك. يساعدك على فهم تجربة اللاعب بشكل شخصي.",
            en: "A player account with demo balance. Use it to try the service before marketing it, or to create demo content for campaigns. Helps you experience the player journey firsthand.",
          },
        ],
      },
      {
        heading: { ar: "شروط الحصول عليه", en: "Eligibility conditions" },
        body: [
          {
            ar: "تُمنح Demo فقط للأفيلييت النشطين الذين لديهم خطة تسويق واضحة أو محتوى جاهز. الطلب يتم عبر Support مع شرح الخطة.",
            en: "Demo is granted to active affiliates with a clear marketing plan or ready content. Request it via Support with a plan summary.",
          },
        ],
      },
      {
        heading: { ar: "إعادة الشحن والمتطلبات", en: "Top-up & requirements" },
        body: [
          {
            ar: "عند نفاد رصيد Demo، يمكنك طلب إعادة شحن عبر تذكرة. يُشترط الاستمرار في التسويق وعدم استخدام Demo للأغراض الشخصية فقط.",
            en: "When demo balance runs out, request a top-up via ticket. Continued marketing is required—demo can't be used for personal purposes only.",
          },
        ],
      },
    ],
    steps: [
      { ar: "جهّز خطة تسويقية واضحة", en: "Prepare a clear marketing plan" },
      { ar: "افتح Support واطلب Demo مع شرح الخطة", en: "Open Support and request Demo with the plan" },
      { ar: "استلم بيانات الحساب التجريبي", en: "Receive demo account credentials" },
      { ar: "اطلب إعادة الشحن عند الحاجة عبر تذكرة", en: "Request top-up via ticket when needed" },
    ],
    quiz: [
      {
        q: { ar: "ما شرط الحصول على Demo؟", en: "Eligibility for Demo?" },
        options: [
          { ar: "لا شروط", en: "No conditions" },
          { ar: "خطة تسويق واضحة ونشاط", en: "A clear marketing plan and activity" },
          { ar: "دفع رسوم", en: "Paying a fee" },
          { ar: "أن تكون يوتيوبر كبير", en: "Being a big YouTuber" },
        ],
        correct: 1,
        explain: { ar: "Demo يُمنح لمن لديه خطة واضحة", en: "Demo is granted to those with a clear plan" },
      },
      {
        q: { ar: "هل يمكنك طلب إعادة شحن Demo؟", en: "Can you request a demo top-up?" },
        options: [
          { ar: "لا، مرة واحدة فقط", en: "No, only once" },
          { ar: "نعم عبر تذكرة Support", en: "Yes, via a Support ticket" },
          { ar: "نعم تلقائياً", en: "Yes, automatically" },
          { ar: "لا يمكن", en: "Cannot" },
        ],
        correct: 1,
        explain: { ar: "إعادة الشحن عبر تذكرة", en: "Top-up is via a ticket" },
      },
    ],
  },

  // 12 ── Forbidden Mistakes
  {
    id: "mistakes",
    index: 11,
    title: { ar: "الأخطاء الممنوعة", en: "Forbidden Mistakes" },
    subtitle: {
      ar: "ما قد يؤدي لإيقاف حسابك",
      en: "What can get your account banned",
    },
    icon: "ShieldAlert",
    illustration: "mistakes",
    objectives: [
      { ar: "تتعرف على 6 مخالفات خطيرة", en: "Recognize 6 serious violations" },
      { ar: "تفهم سبب كل مخالفة", en: "Understand each violation's cause" },
      { ar: "تجنّبها تماماً في عملك", en: "Avoid them in your work" },
    ],
    sections: [
      {
        heading: { ar: "Duplicate Account", en: "Duplicate Account" },
        body: [
          {
            ar: "إنشاء حساب أفيلييت آخر لنفس الشخص أو لاعب يحاول التسجيل عبر رابطك مرتين. يُعتبر تلاعباً ويؤدي لإيقاف الحسابين.",
            en: "Creating another affiliate account for the same person, or a player registering through your link twice. Treated as fraud—both accounts are banned.",
          },
        ],
      },
      {
        heading: { ar: "Spam", en: "Spam" },
        body: [
          {
            ar: "إرسال رسائل غير مرغوبة لمجموعات أو أفراد دون إذن. يضر بسمعة العلامة وقد يؤدي لإبلاغ نطاقاتك وحظر حسابك.",
            en: "Sending unsolicited messages to groups or individuals without consent. Harms brand reputation, can get your domains reported and your account banned.",
          },
        ],
      },
      {
        heading: { ar: "Fake Traffic", en: "Fake Traffic" },
        body: [
          {
            ar: "استخدام بوتات أو خدمات ترافيك وهمي لتضخيم الأرقام. يُكتشف بسهولة من خلال سلوك اللاعبين ويُلغي أي عمولة ناتجة عنه.",
            en: "Using bots or fake traffic services to inflate numbers. Easily detected via player behavior—any resulting commission is voided.",
          },
        ],
      },
      {
        heading: { ar: "Cookie Stuffing", en: "Cookie Stuffing" },
        body: [
          {
            ar: "إسقاط كوكيز الإحالة على زوّار دون نقر فعلي على رابطك. مخالفة خطيرة تُعتبر سرقة عمولات من شركاء آخرين.",
            en: "Dropping attribution cookies on visitors without an actual click on your link. A severe violation—considered stealing commissions from other affiliates.",
          },
        ],
      },
      {
        heading: { ar: "Copy Brand", en: "Copy Brand" },
        body: [
          {
            ar: "استخدام اسم العلامة، الشعار، أو نطاقات مشابهة لخداع اللاعبين بأنك الشركة الرسمية. يُحظر فوراً وقد يؤدي لمساءلة قانونية.",
            en: "Using the brand name, logo, or look-alike domains to deceive players into thinking you're the official company. Immediately banned and may lead to legal action.",
          },
        ],
      },
      {
        heading: { ar: "Fake Ads", en: "Fake Ads" },
        body: [
          {
            ar: "إعلانات بوعود كاذبة (مثل «ربح مضمون 1000$»). تضر بالعلامة وتؤدي لشكاوى ولاسترداد العمولات وتجميد الحساب.",
            en: "Ads with false promises (e.g. \"guaranteed $1,000\"). Harms the brand, triggers complaints, leads to commission clawbacks and account freeze.",
          },
        ],
      },
    ],
    steps: [
      { ar: "اعمل بشفافية وصدق دائماً", en: "Always work transparently and honestly" },
      { ar: "لا تستخدم بوتات أو ترافيك وهمي", en: "Never use bots or fake traffic" },
      { ar: "لا تستخدم اسم العلامة أو الشعار كأنك الشركة", en: "Don't impersonate the company with brand assets" },
      { ar: "تجنّب الوعود الكاذبة في إعلاناتك", en: "Avoid false promises in your ads" },
    ],
    quiz: [
      {
        q: { ar: "ما هو Cookie Stuffing؟", en: "What is cookie stuffing?" },
        options: [
          { ar: "حفظ الكوكيز للاعب", en: "Saving a player's cookies" },
          { ar: "إسقاط كوكيز الإحالة دون نقر فعلي", en: "Dropping attribution cookies without a real click" },
          { ar: "حذف الكوكيز", en: "Deleting cookies" },
          { ar: "نوع إعلان شرعي", en: "A legitimate ad type" },
        ],
        correct: 1,
        explain: { ar: "Cookie stuffing مخالفة خطيرة", en: "Cookie stuffing is a severe violation" },
      },
      {
        q: { ar: "ماذا يحدث عند استخدام Fake Traffic؟", en: "What happens with fake traffic?" },
        options: [
          { ar: "تحصل على عمولة مضاعفة", en: "Double commission" },
          { ar: "تُكتشف وتُلغى العمولات", en: "Detected, commission voided" },
          { ar: "يُكافأ حسابك", en: "Account rewarded" },
          { ar: "لا شيء", en: "Nothing" },
        ],
        correct: 1,
        explain: { ar: "الترافيك الوهمي يُكتشف والعمولات تُلغى", en: "Fake traffic is detected and commissions voided" },
      },
      {
        q: { ar: "أي مما يلي مخالفة؟", en: "Which is a violation?" },
        options: [
          { ar: "استخدام البروموكود في المحتوى", en: "Using promo code in content" },
          { ar: "إنشاء حساب مزدوج (Duplicate)", en: "Creating a duplicate account" },
          { ar: "تحليل Reports", en: "Analyzing Reports" },
          { ar: "فتح تذكرة Support", en: "Opening a Support ticket" },
        ],
        correct: 1,
        explain: { ar: "Duplicate Account مخالفة تؤدي للإيقاف", en: "Duplicate Account is a bannable violation" },
      },
    ],
  },

  // 13 ── Support Teams
  {
    id: "support",
    index: 12,
    title: { ar: "فريق الدعم", en: "Support Teams" },
    subtitle: {
      ar: "أنواع الدعم ومتى تتواصل",
      en: "Support types & when to reach out",
    },
    icon: "Headphones",
    illustration: "support",
    objectives: [
      { ar: "تتعرف على 5 أنواع للدعم", en: "Recognize 5 support types" },
      { ar: "تعرف وظيفة كل فريق", en: "Know each team's role" },
      { ar: "تختار القناة الصحيحة لطلبك", en: "Pick the right channel for your request" },
    ],
    sections: [
      {
        heading: { ar: "Marketing Support", en: "Marketing Support" },
        body: [
          {
            ar: "يساعدك في اختيار القنوات، تحسين الحملات، وتحليل الأداء. تواصل معه عند بدء حملة جديدة أو إذا كانت النتائج أقل من المتوقع.",
            en: "Helps you choose channels, optimize campaigns, and analyze performance. Reach out when starting a new campaign or when results underperform.",
          },
        ],
      },
      {
        heading: { ar: "Design Support", en: "Design Support" },
        body: [
          {
            ar: "يوفّر بانرات، صور، ومواد إبداعية جاهزة للاستخدام. اطلبه عند الحاجة لمحتوى بصري احترافي لحملاتك.",
            en: "Provides banners, images, and ready creative assets. Request when you need professional visuals for your campaigns.",
          },
        ],
      },
      {
        heading: { ar: "Content Support", en: "Content Support" },
        body: [
          {
            ar: "يساعد في صياغة النصوص التسويقية، المقالات، والوصف. مفيد عند إطلاق صفحة هبوط أو إعداد سلسلة رسائل.",
            en: "Helps craft marketing copy, articles, and descriptions. Useful when launching a landing page or a message series.",
          },
        ],
      },
      {
        heading: { ar: "Affiliate Support", en: "Affiliate Support" },
        body: [
          {
            ar: "الدعم الأساسي للحساب: السحب، تغيير البريد، Demo، التحقق من العمولات. كل ما يخص حسابك يبدأ من هنا.",
            en: "Core account support: withdrawals, email change, demo, commission verification. Anything about your account starts here.",
          },
        ],
      },
      {
        heading: { ar: "Telegram Support", en: "Telegram Support" },
        body: [
          {
            ar: "قناة سريعة للأسئلة الخفيفة والإعلانات. ليست لطلبات السحب أو تغيير الحساب—هذه عبر التذاكر الرسمية فقط.",
            en: "A fast channel for quick questions and announcements. Not for withdrawals or account changes—those require official tickets.",
          },
        ],
      },
    ],
    steps: [
      { ar: "حدّد نوع طلبك أولاً", en: "Identify your request type first" },
      { ar: "اختر القناة المناسبة (تذكرة للتغيرات، Telegram للأسئلة السريعة)", en: "Pick the right channel (ticket for changes, Telegram for quick questions)" },
      { ar: "اكتب طلبك بوضوح وأرفق Affiliate ID", en: "Write clearly and attach Affiliate ID" },
      { ar: "تابع الردود وقيّم جودة الدعم", en: "Follow up and rate support quality" },
    ],
    quiz: [
      {
        q: { ar: "أي فريق تختار لطلب بانر إعلاني؟", en: "Which team for an ad banner?" },
        options: [
          { ar: "Affiliate Support", en: "Affiliate Support" },
          { ar: "Design Support", en: "Design Support" },
          { ar: "Telegram Support", en: "Telegram Support" },
          { ar: "Finance Support", en: "Finance Support" },
        ],
        correct: 1,
        explain: { ar: "Design Support يوفر المواد البصرية", en: "Design Support provides visuals" },
      },
      {
        q: { ar: "أين تطلب السحب؟", en: "Where do you request a withdrawal?" },
        options: [
          { ar: "Telegram فقط", en: "Telegram only" },
          { ar: "Affiliate Support عبر تذكرة", en: "Affiliate Support via ticket" },
          { ar: "Design Support", en: "Design Support" },
          { ar: "Content Support", en: "Content Support" },
        ],
        correct: 1,
        explain: { ar: "السحب عبر تذكرة Affiliate Support", en: "Withdrawals via Affiliate Support ticket" },
      },
      {
        q: { ar: "ما استخدام Telegram Support؟", en: "What's Telegram Support for?" },
        options: [
          { ar: "طلبات السحب", en: "Withdrawal requests" },
          { ar: "الأسئلة السريعة والإعلانات", en: "Quick questions and announcements" },
          { ar: "تغيير البريد", en: "Email changes" },
          { ar: "إعادة شحن Demo", en: "Demo top-up" },
        ],
        correct: 1,
        explain: { ar: "Telegram للأسئلة الخفيفة فقط", en: "Telegram is for light questions only" },
      },
    ],
  },

  // 14 ── FAQ
  {
    id: "faq",
    index: 13,
    title: { ar: "الأسئلة الشائعة", en: "FAQ" },
    subtitle: {
      ar: "إجابات سريعة على أكثر الأسئلة",
      en: "Quick answers to top questions",
    },
    icon: "HelpCircle",
    illustration: "faq",
    objectives: [
      { ar: "تجد إجابات سريعة لأشهر الأسئلة", en: "Find quick answers to common questions" },
      { ar: "تعرف متى تتواصل مع الدعم", en: "Know when to contact support" },
    ],
    sections: [
      {
        heading: { ar: "أسئلة الحساب والعمولة", en: "Account & commission questions" },
        body: [
          {
            ar: "كيف أسحب؟ افتح تذكرة سحب عبر Support. كيف أغيّر البريد؟ عبر تذكرة Email Change. ما هو Hold؟ فترة احتجاز العمولة قبل توفّرها للسحب. ما هو FTD؟ أول إيداع حقيقي للاعب. متى تصل العمولة؟ بعد انتهاء Hold وفي موعد السحب القادم. كيف أرفع نسبة العمولة؟ بزيادة FTD الشهري والتفاوض مع Affiliate Manager.",
            en: "How to withdraw? Open a withdrawal ticket via Support. How to change email? Via an Email Change ticket. What is Hold? The holding period before commission becomes withdrawable. What is FTD? Player's first real deposit. When does commission arrive? After Hold expires, on the next payout date. How to raise commission rate? Increase monthly FTDs and negotiate with your Affiliate Manager.",
          },
        ],
      },
    ],
    steps: [
      { ar: "راجع هذه الأسئلة قبل التواصل مع الدعم", en: "Review these before contacting support" },
      { ar: "استخدم البحث في الأعلى للوصول السريع", en: "Use the top search to jump quickly" },
    ],
    quiz: [
      {
        q: { ar: "متى تصل العمولة بعد طلب السحب؟", en: "When does commission arrive after withdrawal request?" },
        options: [
          { ar: "بعد انتهاء Hold وفي موعد السحب القادم", en: "After Hold and on next payout date" },
          { ar: "فوراً", en: "Instantly" },
          { ar: "بعد سنة", en: "After a year" },
          { ar: "لا تصل", en: "Never" },
        ],
        correct: 0,
        explain: { ar: "العمولة تصل بعد Hold وموعد السحب", en: "After Hold and payout date" },
      },
      {
        q: { ar: "كيف ترفع نسبة العمولة؟", en: "How to raise commission rate?" },
        options: [
          { ar: "بزيادة FTD الشهري والتفاوض مع Manager", en: "By increasing monthly FTDs and negotiating with Manager" },
          { ar: "بطلب من Support فقط", en: "Just ask Support" },
          { ar: "لا يمكن رفعها", en: "Cannot be raised" },
          { ar: "بشراء اشتراك", en: "By buying a subscription" },
        ],
        correct: 0,
        explain: { ar: "العمولة ترتبط بالأداء والتفاوض", en: "Commission depends on performance & negotiation" },
      },
    ],
  },

  // 15 ── Final Exam
  {
    id: "final-exam",
    index: 14,
    title: { ar: "الاختبار النهائي", en: "Final Exam" },
    subtitle: {
      ar: "اجتزه لتحصل على الشهادة",
      en: "Pass it to earn your certificate",
    },
    icon: "Award",
    illustration: "exam",
    objectives: [
      { ar: "تختبر فهمك الشامل لكل المراحل", en: "Test your comprehensive understanding" },
      { ar: "تحصل على شهادة إتمام الدورة", en: "Earn the course completion certificate" },
    ],
    sections: [
      {
        heading: { ar: "تعليمات الاختبار", en: "Exam instructions" },
        body: [
          {
            ar: "الاختبار يضم 10 أسئلة من جميع المراحل. تحتاج إلى 70% للنجاح. لا يوجد حد زمني. إذا لم تنجح، يمكنك إعادة المحاولة في أي وقت.",
            en: "The exam has 10 questions from all stages. You need 70% to pass. No time limit. If you fail, you can retry anytime.",
          },
        ],
      },
    ],
    steps: [
      { ar: "راجع أي مرحلة تشعر أنها بحاجة لمراجعة", en: "Review any stage you feel unsure about" },
      { ar: "ابدأ الاختبار وأجب بهدوء", en: "Start the exam and answer calmly" },
      { ar: "عند النجاح، حمّل شهادتك", en: "On passing, download your certificate" },
    ],
    // quiz filled dynamically by the engine — placeholder here
    quiz: [],
  },
];

// Build the final exam from all stage questions (10 picked across all stages)
export function buildFinalExam(): QuizQuestion[] {
  const picks: QuizQuestion[] = [];
  // Pick first question from each stage that has at least one
  for (const s of stages) {
    if (s.quiz.length > 0) picks.push(s.quiz[0]);
    if (picks.length >= 10) break;
  }
  // If not enough, fill from remaining questions
  if (picks.length < 10) {
    for (const s of stages) {
      for (let i = 1; i < s.quiz.length; i++) {
        picks.push(s.quiz[i]);
        if (picks.length >= 10) break;
      }
      if (picks.length >= 10) break;
    }
  }
  return picks.slice(0, 10);
}
