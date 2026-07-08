// Affiliate Academy - Internationalization (AR / EN)
// All UI labels used in chrome (sidebar, top bar, buttons, common UI)

export type Lang = "ar" | "en";

export const ui = {
  brandName: { ar: "أكاديمية الشركاء", en: "Affiliate Academy" },
  brandTagline: { ar: "تعلّم. تسوّق. اربح.", en: "Learn. Market. Earn." },

  // Top bar / search
  searchPlaceholder: { ar: "ابحث في الدروس والمصطلحات...", en: "Search lessons & terms..." },
  searchEmpty: { ar: "لا توجد نتائج مطابقة", en: "No matching results" },
  searchResults: { ar: "النتائج", en: "Results" },
  darkMode: { ar: "الوضع الليلي", en: "Dark mode" },
  lightMode: { ar: "الوضع النهاري", en: "Light mode" },
  language: { ar: "English", en: "العربية" },
  progress: { ar: "التقدّم", en: "Progress" },
  progressOf: { ar: "من", en: "of" },
  stage: { ar: "مرحلة", en: "Stage" },
  stageDone: { ar: "مكتملة", en: "Done" },
  stageLocked: { ar: "مقفلة", en: "Locked" },
  stageCurrent: { ar: "الحالية", en: "Current" },

  // Sidebar / overview
  learningPath: { ar: "مسار التعلّم", en: "Learning Path" },
  overview: { ar: "نظرة عامة", en: "Overview" },
  startLearning: { ar: "ابدأ التعلّم", en: "Start Learning" },
  continueLearning: { ar: "أكمل التعلّم", en: "Continue" },
  restartCourse: { ar: "إعادة الدورة", en: "Restart course" },
  switchRole: { ar: "تبديل الدور", en: "Switch role" },
  roleAffiliate: { ar: "أفيلييت", en: "Affiliate" },
  roleAdmin: { ar: "مدير", en: "Admin" },

  // Stage footer / nav
  nextStage: { ar: "المرحلة التالية", en: "Next stage" },
  previousStage: { ar: "المرحلة السابقة", en: "Previous stage" },
  markComplete: { ar: "إنهاء المرحلة", en: "Mark complete" },
  completeQuizFirst: { ar: "أجب على الاختبار للمتابعة", en: "Pass the quiz to continue" },

  // Quiz
  quiz: { ar: "اختبار سريع", en: "Quick quiz" },
  quizIntro: { ar: "أجب على الأسئلة التالية للمتابعة", en: "Answer the questions to unlock the next stage" },
  submitQuiz: { ar: "إرسال الإجابات", en: "Submit answers" },
  quizScore: { ar: "نتيجتك", en: "Your score" },
  quizRetry: { ar: "إعادة المحاولة", en: "Try again" },
  quizPassed: { ar: "أحسنت! اجتزت الاختبار", en: "Great! You passed" },
  quizFailed: { ar: "تحتاج إلى 70% على الأقل للمتابعة", en: "You need at least 70% to continue" },

  // Admin
  adminTitle: { ar: "لوحة تحكم الإدارة", en: "Admin Dashboard" },
  adminSubtitle: { ar: "إدارة المحتوى، المستخدمين، والإشعارات", en: "Manage content, users & notifications" },
  adminOverview: { ar: "نظرة عامة", en: "Overview" },
  adminStages: { ar: "الدروس", en: "Lessons" },
  adminUsers: { ar: "المستخدمون", en: "Users" },
  adminNotifications: { ar: "الإشعارات", en: "Notifications" },
  adminQuestions: { ar: "أكثر الأسئلة مشاهدة", en: "Top questions" },
  totalLearners: { ar: "إجمالي المتعلّمين", en: "Total learners" },
  certifiedLearners: { ar: "حاصلون على الشهادة", en: "Certified" },
  avgCompletion: { ar: "متوسط الإكمال", en: "Avg. completion" },
  activeToday: { ar: "نشط اليوم", en: "Active today" },
  publishNotification: { ar: "نشر إشعار", en: "Publish notification" },
  notificationTitle: { ar: "العنوان", en: "Title" },
  notificationBody: { ar: "المحتوى", en: "Body" },
  send: { ar: "إرسال", en: "Send" },

  // Welcome
  welcomeTitle: { ar: "مرحباً بك في أكاديمية الشركاء", en: "Welcome to Affiliate Academy" },
  welcomeDesc: {
    ar: "منصة تعليمية تفاعلية تأخذك خطوة بخطوة من فهم التسويق بالعمولة حتى سحب أرباحك الأولى.",
    en: "An interactive platform that walks you step-by-step from understanding affiliate marketing to your first payout."
  },
  welcomeCta: { ar: "ابدأ رحلتك الآن", en: "Start your journey" },

  // Final / certificate
  finalExamTitle: { ar: "الاختبار النهائي", en: "Final Exam" },
  finalExamDesc: { ar: "أجب على 10 أسئلة شاملة لتحصل على شهادة إتمام الدورة", en: "Answer 10 comprehensive questions to earn your certificate" },
  certificateTitle: { ar: "شهادة إتمام الدورة", en: "Course Completion Certificate" },
  certificateAwardedTo: { ar: "تُمنح هذه الشهادة إلى", en: "This certificate is awarded to" },
  certificateBody: {
    ar: "لاكماله بنجاح برنامج تدريب المسوّقين (Affiliate) بجميع مراحله الخمس عشرة",
    en: "for successfully completing the 15-stage Affiliate training program"
  },
  downloadCertificate: { ar: "تحميل الشهادة", en: "Download certificate" },
  retakeExam: { ar: "إعادة الاختبار", en: "Retake exam" },

  // Misc
  close: { ar: "إغلاق", en: "Close" },
  save: { ar: "حفظ", en: "Save" },
  cancel: { ar: "إلغاء", en: "Cancel" },
  openAdmin: { ar: "لوحة الإدارة", en: "Admin panel" },
  backToCourse: { ar: "الرجوع للدورة", en: "Back to course" },
  requirePass: { ar: "يجب اجتياز المرحلة السابقة أولاً", en: "Complete previous stage first" },
  completedAll: { ar: "لقد أكملت جميع المراحل!", en: "You completed all stages!" },
  allRightsReserved: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },

  // Tips
  proTip: { ar: "نصيحة احترافية", en: "Pro tip" },
  example: { ar: "مثال", en: "Example" },
  warning: { ar: "تحذير", en: "Warning" },

  // Stage content type labels
  objectives: { ar: "ماذا ستتعلّم", en: "What you'll learn" },
  steps: { ar: "الخطوات العملية", en: "Practical steps" },
  glossary: { ar: "مصطلحات أساسية", en: "Key terms" },
} as const;

export type UiKey = keyof typeof ui;

export function t(key: UiKey, lang: Lang): string {
  return ui[key][lang];
}
