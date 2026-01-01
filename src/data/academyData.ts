export interface Course {
  id: number;
  title: string;
  description: string;
  icon: string;
  level: 'مبتدئ' | 'متوسط' | 'متقدم';
  category: 'web' | 'app' | 'backend' | 'ai';
  duration: string;
  lessons: number;
  rating: number;
  students: number;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
}

export interface Quiz {
  title: string;
  questions: QuizQuestion[];
}

export interface QuizResult {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  userAnswers: (number | null)[];
  date: string;
}

export interface Message {
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface User {
  username: string;
  email: string;
  joined: string;
}

export const coursesData: Course[] = [
  // Web Development Courses
  {
    id: 1,
    title: "HTML5 & CSS3 من الصفر",
    description: "تعلم أساسيات بناء صفحات الويب باستخدام HTML5 و CSS3 الحديثة",
    icon: "fab fa-html5",
    level: "مبتدئ",
    category: "web",
    duration: "10 ساعات",
    lessons: 15,
    rating: 4.9,
    students: 4500
  },
  {
    id: 2,
    title: "JavaScript المتقدم",
    description: "احترف JavaScript من المفاهيم الأساسية إلى البرمجة المتقدمة",
    icon: "fab fa-js",
    level: "متوسط",
    category: "web",
    duration: "20 ساعة",
    lessons: 25,
    rating: 4.8,
    students: 3800
  },
  {
    id: 3,
    title: "React.js للمحترفين",
    description: "بناء تطبيقات ويب تفاعلية باستخدام React.js وأحدث الممارسات",
    icon: "fab fa-react",
    level: "متقدم",
    category: "web",
    duration: "25 ساعة",
    lessons: 30,
    rating: 4.9,
    students: 2900
  },
  {
    id: 4,
    title: "Vue.js 3 الشامل",
    description: "تعلم Vue.js 3 من البداية وبناء تطبيقات SPA احترافية",
    icon: "fab fa-vuejs",
    level: "متوسط",
    category: "web",
    duration: "18 ساعة",
    lessons: 22,
    rating: 4.7,
    students: 2100
  },
  // App Development Courses
  {
    id: 5,
    title: "Flutter للمبتدئين",
    description: "تعلم تطوير تطبيقات الموبايل باستخدام Flutter و Dart",
    icon: "fas fa-mobile-alt",
    level: "مبتدئ",
    category: "app",
    duration: "22 ساعة",
    lessons: 28,
    rating: 4.9,
    students: 3200
  },
  {
    id: 6,
    title: "React Native المتقدم",
    description: "بناء تطبيقات موبايل احترافية لأندرويد وآيفون بكود واحد",
    icon: "fab fa-react",
    level: "متقدم",
    category: "app",
    duration: "28 ساعة",
    lessons: 35,
    rating: 4.8,
    students: 2600
  },
  {
    id: 7,
    title: "Swift و iOS Development",
    description: "تطوير تطبيقات iOS أصلية باستخدام Swift و SwiftUI",
    icon: "fab fa-apple",
    level: "متوسط",
    category: "app",
    duration: "30 ساعة",
    lessons: 38,
    rating: 4.7,
    students: 1800
  },
  {
    id: 8,
    title: "Kotlin و Android",
    description: "تطوير تطبيقات أندرويد أصلية باستخدام Kotlin و Jetpack Compose",
    icon: "fab fa-android",
    level: "متوسط",
    category: "app",
    duration: "26 ساعة",
    lessons: 32,
    rating: 4.8,
    students: 2400
  },
  // Backend Development Courses
  {
    id: 9,
    title: "Node.js و Express",
    description: "بناء APIs قوية وسريعة باستخدام Node.js و Express.js",
    icon: "fab fa-node-js",
    level: "متوسط",
    category: "backend",
    duration: "20 ساعة",
    lessons: 24,
    rating: 4.9,
    students: 3500
  },
  {
    id: 10,
    title: "Python Django",
    description: "تطوير تطبيقات ويب متكاملة باستخدام Django Framework",
    icon: "fab fa-python",
    level: "متوسط",
    category: "backend",
    duration: "24 ساعة",
    lessons: 30,
    rating: 4.8,
    students: 2800
  },
  {
    id: 11,
    title: "قواعد البيانات MongoDB",
    description: "احترف MongoDB وتصميم قواعد البيانات NoSQL",
    icon: "fas fa-database",
    level: "متوسط",
    category: "backend",
    duration: "15 ساعة",
    lessons: 18,
    rating: 4.7,
    students: 2200
  },
  {
    id: 12,
    title: "PostgreSQL المتقدم",
    description: "تعلم PostgreSQL من الأساسيات إلى الاستعلامات المتقدمة",
    icon: "fas fa-database",
    level: "متقدم",
    category: "backend",
    duration: "18 ساعة",
    lessons: 22,
    rating: 4.8,
    students: 1900
  },
  // AI & Data Science Courses
  {
    id: 13,
    title: "مقدمة في Python",
    description: "تعلم أساسيات البرمجة مع لغة Python خطوة بخطوة من الصفر",
    icon: "fab fa-python",
    level: "مبتدئ",
    category: "ai",
    duration: "8 ساعات",
    lessons: 12,
    rating: 4.8,
    students: 5340
  },
  {
    id: 14,
    title: "أساسيات الذكاء الاصطناعي",
    description: "تعرف على مفاهيم الذكاء الاصطناعي وتعلم الآلة الأساسية",
    icon: "fas fa-brain",
    level: "مبتدئ",
    category: "ai",
    duration: "10 ساعات",
    lessons: 10,
    rating: 4.9,
    students: 4210
  },
  {
    id: 15,
    title: "تحليل البيانات مع Pandas",
    description: "استخدام مكتبة Pandas لتحليل ومعالجة البيانات الضخمة",
    icon: "fas fa-chart-bar",
    level: "متوسط",
    category: "ai",
    duration: "6 ساعات",
    lessons: 8,
    rating: 4.7,
    students: 2890
  },
  {
    id: 16,
    title: "تعلم الآلة Machine Learning",
    description: "تعلم خوارزميات التعلم الآلي وتطبيقاتها العملية",
    icon: "fas fa-robot",
    level: "متوسط",
    category: "ai",
    duration: "12 ساعة",
    lessons: 15,
    rating: 4.9,
    students: 3780
  },
  {
    id: 17,
    title: "التعلم العميق Deep Learning",
    description: "الشبكات العصبية والتعلم العميق باستخدام TensorFlow",
    icon: "fas fa-network-wired",
    level: "متقدم",
    category: "ai",
    duration: "15 ساعة",
    lessons: 18,
    rating: 4.8,
    students: 2560
  },
  {
    id: 18,
    title: "معالجة اللغة الطبيعية",
    description: "تحليل النصوص والفهم الآلي للغة البشرية وتطبيقاتها",
    icon: "fas fa-language",
    level: "متقدم",
    category: "ai",
    duration: "10 ساعات",
    lessons: 12,
    rating: 4.6,
    students: 1820
  }
];

export const quizzesData: Record<number, Quiz> = {
  1: {
    title: "اختبار HTML5 & CSS3",
    questions: [
      { q: "ما هو الوسم المستخدم لإنشاء رابط في HTML؟", options: ["<link>", "<a>", "<href>", "<url>"], correct: 1 },
      { q: "ما هي خاصية CSS لتغيير لون الخلفية؟", options: ["color", "bg-color", "background-color", "back-color"], correct: 2 },
      { q: "أي من التالي يُستخدم لإنشاء قائمة مرقمة؟", options: ["<ul>", "<ol>", "<li>", "<list>"], correct: 1 },
      { q: "ما هو الوسم الصحيح لإدراج صورة؟", options: ["<image>", "<img>", "<pic>", "<photo>"], correct: 1 },
      { q: "أي خاصية تُستخدم لجعل النص عريضاً؟", options: ["font-style", "text-weight", "font-weight", "text-bold"], correct: 2 }
    ]
  },
  2: {
    title: "اختبار JavaScript",
    questions: [
      { q: "ما هي الطريقة الصحيحة للتعليق في JavaScript؟", options: ["<!-- -->", "//", "**", "##"], correct: 1 },
      { q: "كيف تُعلن عن متغير في JavaScript الحديثة؟", options: ["var x", "let x", "const x", "جميعها صحيحة"], correct: 3 },
      { q: "ما هو ناتج typeof []؟", options: ["array", "object", "list", "undefined"], correct: 1 },
      { q: "ما هي الدالة لطباعة رسالة في الكونسول؟", options: ["print()", "log()", "console.log()", "write()"], correct: 2 },
      { q: "ما هو الفرق بين == و ===؟", options: ["لا فرق", "=== يقارن النوع والقيمة", "== أسرع", "=== للنصوص فقط"], correct: 1 }
    ]
  },
  5: {
    title: "اختبار Flutter",
    questions: [
      { q: "ما هي لغة البرمجة المستخدمة في Flutter؟", options: ["JavaScript", "Kotlin", "Dart", "Swift"], correct: 2 },
      { q: "ما هو الـ Widget الأساسي للنصوص؟", options: ["Label", "Text", "TextView", "String"], correct: 1 },
      { q: "أي من التالي يُستخدم لترتيب العناصر أفقياً؟", options: ["Column", "Row", "Stack", "Container"], correct: 1 },
      { q: "ما هو Hot Reload؟", options: ["إعادة تشغيل التطبيق", "تحديث سريع للكود", "حذف الكاش", "تحميل البيانات"], correct: 1 },
      { q: "أي Widget يُستخدم للتمرير؟", options: ["Scroll", "ListView", "ScrollView", "List"], correct: 1 }
    ]
  },
  9: {
    title: "اختبار Node.js",
    questions: [
      { q: "ما هو Node.js؟", options: ["لغة برمجة", "بيئة تشغيل JavaScript", "قاعدة بيانات", "إطار عمل"], correct: 1 },
      { q: "ما هو npm؟", options: ["Node Package Manager", "New Programming Method", "Network Protocol", "None"], correct: 0 },
      { q: "كيف تُنشئ خادم HTTP في Node.js؟", options: ["http.server()", "http.createServer()", "new Server()", "createHTTP()"], correct: 1 },
      { q: "ما هو Express.js؟", options: ["قاعدة بيانات", "لغة برمجة", "إطار عمل للويب", "مكتبة رسوميات"], correct: 2 },
      { q: "ما هو الـ middleware؟", options: ["خادم وسيط", "دالة وسيطة", "قاعدة بيانات", "بروتوكول"], correct: 1 }
    ]
  },
  13: {
    title: "اختبار Python",
    questions: [
      { q: "ما هي الطريقة الصحيحة لطباعة نص في Python؟", options: ["echo()", "print()", "console.log()", "write()"], correct: 1 },
      { q: "ما هو نوع البيانات [1, 2, 3]؟", options: ["array", "tuple", "list", "set"], correct: 2 },
      { q: "كيف تُعرّف دالة في Python؟", options: ["function", "def", "func", "define"], correct: 1 },
      { q: "ما هو ناتج 10 // 3؟", options: ["3.33", "3", "4", "10"], correct: 1 },
      { q: "أي من التالي صحيح للتعليق؟", options: ["//", "/* */", "#", "<!---->"], correct: 2 }
    ]
  },
  14: {
    title: "اختبار الذكاء الاصطناعي",
    questions: [
      { q: "ما هو الذكاء الاصطناعي؟", options: ["لغة برمجة", "محاكاة الذكاء البشري", "قاعدة بيانات", "نظام تشغيل"], correct: 1 },
      { q: "ما هو Machine Learning؟", options: ["تعلم الآلة", "برمجة الآلات", "صيانة الحاسوب", "شبكات الحاسوب"], correct: 0 },
      { q: "ما هو Deep Learning؟", options: ["التعلم السطحي", "التعلم العميق", "التعلم السريع", "التعلم البطيء"], correct: 1 },
      { q: "ما هي الشبكة العصبية؟", options: ["نوع من الكابلات", "نموذج رياضي", "لغة برمجة", "قاعدة بيانات"], correct: 1 },
      { q: "أي مكتبة تُستخدم للتعلم العميق؟", options: ["NumPy", "Pandas", "TensorFlow", "Matplotlib"], correct: 2 }
    ]
  }
};

// Generate default quizzes for courses that don't have specific ones
coursesData.forEach(course => {
  if (!quizzesData[course.id]) {
    quizzesData[course.id] = {
      title: `اختبار ${course.title}`,
      questions: [
        { q: `ما هو الموضوع الرئيسي لكورس ${course.title}؟`, options: ["البرمجة", "التصميم", "التحليل", "جميعها"], correct: 3 },
        { q: "ما هو أهم مبدأ في البرمجة؟", options: ["السرعة", "الكفاءة", "سهولة القراءة", "جميعها"], correct: 3 },
        { q: "لماذا نتعلم البرمجة؟", options: ["للتوظيف", "لحل المشاكل", "للإبداع", "جميعها"], correct: 3 },
        { q: "ما هي أفضل طريقة للتعلم؟", options: ["القراءة فقط", "التطبيق العملي", "المشاهدة فقط", "لا شيء"], correct: 1 },
        { q: "ما هو مفتاح النجاح في البرمجة؟", options: ["الموهبة", "الممارسة", "الحظ", "لا شيء"], correct: 1 }
      ]
    };
  }
});

export const categoryNames: Record<string, string> = {
  web: 'تطوير الفرونت اند',
  app: 'التطبيقات',
  backend: 'الباك إند',
  ai: 'الذكاء الاصطناعي'
};

export const subjectNames: Record<string, string> = {
  support: 'دعم فني',
  courses: 'استفسار عن الكورسات',
  payment: 'مشكلة في الدفع',
  partnership: 'شراكة',
  other: 'أخرى'
};