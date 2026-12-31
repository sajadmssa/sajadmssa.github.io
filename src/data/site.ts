// All site text lives here, in both languages. Edit this file (and projects.json /
// services.json) to change what the site says; the Arabic and English pages are both
// built from it.
import projectsData from './projects.json';
import servicesData from './services.json';
import videoText from './videos-text.json';
import screensData from './screens.json';
import faqData from './faq.json';

export type Lang = 'ar' | 'en';
export const LANGS: Lang[] = ['ar', 'en'];
export type T = { ar: string; en: string };
export type TL = { ar: string[]; en: string[] };

export interface Project {
  id: string;
  name: string;
  nameAr: string;
  status: 'store' | 'limited' | 'development' | 'completed';
  platform: string;
  category: string; // schema.org applicationCategory
  store: string | null;
  repo: string | null;
  download?: string | null;
  app?: string; // live web app, shown as an "Open the app" button
  icon: string | null;
  screens: string[];
  tech: string[];
  summary: T;
  role: T;
  features: TL;
  seo: { title: T; description: T }; // <title> and meta description of the project page
}
export interface Service {
  id: string;
  pillar: 'build' | 'create' | 'teach' | 'more';
  icon: string;
  tags: string[];
  projects: string[];
  title: T;
  desc: T;
}

export const projects = projectsData as Project[];
export const services = servicesData as Service[];

// Answers may contain [text](target): "#section", "project:<id>" or a full https URL.
export const faq = faqData as { q: T; a: T }[];
export const faqParts = (text: string, lang: Lang) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/).map((s) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(s);
    if (!m) return { text: s };
    const id = m[2].startsWith('project:') ? m[2].slice(8) : null;
    if (id && !projects.some((p) => p.id === id)) throw new Error(`faq.json links to unknown project "${id}"`);
    return { text: m[1], href: id ? `/${lang}/projects/${id}/` : m[2] };
  });
const screens = screensData as Record<string, T>;

export const SITE = 'https://sajadmssa.github.io';

export const contact = {
  email: 'rfsdm9@gmail.com',
  phone: '07726654540',
  phoneIntl: '+9647726654540',
  whatsapp: 'https://wa.me/9647726654540',
  linkedin: 'https://www.linkedin.com/in/م-سجاد-ناظم-3004b7181',
  github: 'https://github.com/sajadmssa',
  facebook: 'https://www.facebook.com/share/1Mjcj93DjJ/',
  instagram: 'https://www.instagram.com/f__s.199/',
  tiktok: 'https://www.tiktok.com/@rfsd_',
  youtube: 'https://youtube.com/@msajadn9749',
  storePublisher: 'https://apps.microsoft.com/search/publisher?name=Eng+Sajjad+Nadhim',
};

export const ui = {
  ar: {
    dir: 'rtl',
    name: 'سجاد ناظم',
    altName: 'Sajjad Nadhim',
    title: 'سجاد ناظم — مطوّر برمجيات وتطبيقات في بغداد',
    description: 'سجاد ناظم، مطوّر برمجيات من بغداد يبني أنظمة وتطبيقات سطح مكتب وهواتف بواجهات عربية، وله خمسة برامج منشورة على Microsoft Store.',
    brandSub: 'مهندس تقنيات حاسوب',
    skip: 'تخطَّ إلى المحتوى',
    nav: { about: 'نبذة', services: 'الخدمات', projects: 'المشاريع', videos: 'الفيديوهات', skills: 'المهارات', journey: 'المسيرة', contact: 'تواصل' },
    cv: 'السيرة',
    cvHref: '/ar/cv/',
    switchLabel: 'English',
    switchHref: '/en/',
    themeLabel: 'تبديل الوضع الفاتح والداكن',
    menu: 'القائمة',
    palette: 'بحث سريع',
    palettePlaceholder: 'اكتب للبحث في الأقسام والمشاريع…',
    paletteEmpty: 'لا توجد نتائج',
    paletteGroups: { sections: 'الأقسام', projects: 'المشاريع', actions: 'إجراءات' },
    actions: { theme: 'تبديل الوضع الفاتح/الداكن', lang: 'Switch to English', whatsapp: 'مراسلة على واتساب', email: 'إرسال بريد إلكتروني', cv: 'فتح السيرة الذاتية' },
    hero: {
      role: 'مطوّر برمجيات · سطح مكتب وموبايل',
      lead: 'مهندس ومطور برمجيات، أبني أنظمة حاسوب وتطبيقات سطح مكتب وهواتف ذكية تلبي الاحتياجات العملية والتجارية، وبرامجي منشورة على Microsoft Store.',
      ctaProjects: 'استعرض أعمالي',
      ctaWhatsapp: 'تواصل عبر واتساب',
      location: 'بغداد، العراق',
      available: 'متاح لمشاريع جديدة',
      scroll: 'مرّر للأسفل',
    },
    store: {
      kicker: 'منشور رسمياً',
      title: 'برامجي على Microsoft Store',
      text: 'تطبيقات Windows عربية تعمل دون إنترنت، اجتازت مراجعة Microsoft ومتاحة للتنزيل المباشر.',
      all: 'كل برامجي في المتجر',
      get: 'تنزيل من Microsoft Store',
      getShort: 'تنزيل',
    },
    about: {
      kicker: 'من أنا',
      title: 'نبذة عني',
      bio: 'مهندس ومطور برمجيات، أمتلك خبرة في تطوير مجموعة متنوعة من أنظمة الحاسوب وتطبيقات سطح المكتب والهواتف الذكية، وتصميم الحلول البرمجية التي تلبي مختلف الاحتياجات العملية والتجارية. أمتلك مهارات في البرمجة، وتصميم المنتجات باستخدام الذكاء الاصطناعي، وتصميم واجهات المستخدم، وتطوير الحلول الرقمية وتحسين كفاءة العمل. كما أمتلك خبرة في التصميم الإبداعي والتسويق الرقمي، وأسعى باستمرار إلى توظيف التقنيات الحديثة لتطوير أنظمة وتطبيقات احترافية وموثوقة، مع التركيز على الجودة والابتكار وتحقيق أفضل النتائج.',
      objectiveTitle: 'هدفي المهني',
      objective: 'مهندس تقنيات حاسوب أسعى إلى توظيف مهاراتي التقنية والبرمجية في تطوير حلول ومنتجات رقمية مبتكرة.',
      interestsTitle: 'أبحث عن',
      interests: ['فرص دولية عن بُعد', 'شركات محلية', 'جهات حكومية', 'عمل حر'],
      principlesTitle: 'كيف أعمل',
      principles: [
        { t: 'يعمل دون إنترنت', d: 'بياناتك على جهازك، والنظام يعمل حتى عند انقطاع الشبكة.' },
        { t: 'عربي أولاً', d: 'واجهات عربية من اليمين إلى اليسار، مصممة لمستخدميها.' },
        { t: 'بياناتك محمية', d: 'نسخ احتياطي واستعادة وتشفير وسجل تدقيق لكل عملية.' },
      ],
    },
    services: {
      kicker: 'ما الذي أقدّمه',
      title: 'خدماتي',
      text: 'من فكرة النظام إلى نشره، ومن الهوية البصرية إلى التدريب.',
      pillars: {
        build: { t: 'برمجة وتطوير', d: 'أنظمة وتطبيقات تعمل على الحاسوب والهاتف والمتصفح.' },
        create: { t: 'تصميم وتسويق', d: 'واجهات وهويات بصرية ومحتوى يجذب جمهورك.' },
        teach: { t: 'تدريب وإرشاد', d: 'دورات عملية ودعم لمشاريع التخرج.' },
        more: { t: 'خدمات أخرى', d: 'حلول جاهزة حسب حاجتك.' },
      },
      related: 'أعمال مرتبطة',
    },
    projects: {
      kicker: 'أعمالي',
      title: 'المشاريع',
      text: 'أنظمة وتطبيقات صممتها وطورتها بنفسي، بتركيز على الموثوقية وحماية البيانات.',
      filters: { all: 'الكل', store: 'على Microsoft Store', completed: 'مكتمل', development: 'قيد التطوير', limited: 'إصدار محدود' },
      filterLabel: 'تصفية المشاريع',
      status: { store: 'منشور على Microsoft Store', development: 'قيد التطوير', limited: 'إصدار محدود', completed: 'مكتمل' },
      open: 'تفاصيل المشروع',
      techFilter: 'مشاريع تستخدم',
      clear: 'إلغاء التصفية',
    },
    videos: videoText.ar,
    project: {
      back: 'كل المشاريع',
      role: 'دوري',
      platform: 'المنصة',
      status: 'الحالة',
      tech: 'التقنيات',
      features: 'أهم المميزات',
      screens: 'لقطات الشاشة',
      noScreens: 'اللقطات قريباً، المشروع قيد التطوير.',
      download: 'تنزيل مباشر (APK)',
      openApp: 'افتح التطبيق',
      github: 'صفحة المشروع على GitHub',
      prev: 'السابق',
      next: 'التالي',
      close: 'إغلاق',
      interested: 'تحتاج نظاماً مشابهاً؟',
      interestedText: 'أخبرني بفكرتك وسأقترح عليك الحل الأنسب.',
    },
    skills: {
      kicker: 'المهارات',
      title: 'المهارات والتقنيات',
      text: 'كل تقنية مرتبطة بالمشاريع التي استخدمتها فيها فعلاً. اضغط على تقنية لعرض مشاريعها.',
      soft: 'المهارات الشخصية',
      tools: 'الأدوات',
      creative: 'التصميم والإبداع',
    },
    journey: {
      kicker: 'المسيرة',
      title: 'الخبرة والتعليم',
      present: 'الآن',
      supporting: 'مهارات مساندة: إدارة الصفحات، التسويق الرقمي وإدارة الحملات الإعلانية، إنتاج المحتوى المرئي والمونتاج.',
      jobs: [
        { when: '2021 — الآن', t: 'مطوّر برمجيات مستقل', at: 'عمل حر' },
        { t: 'رئيس المؤسسة', at: 'مؤسسة الرواد للتطوير الذاتي للمطبوعات' },
      ],
      degree: { when: '2020/2021', t: 'بكالوريوس هندسة تقنيات الحاسوب', at: 'جامعة الإمام جعفر الصادق (ع)' },
      courses: 'دورات',
      courseList: [
        { i: 'code', t: 'دورات البرمجة', d: 'تطوير تطبيقات سطح المكتب والويب والموبايل' },
        { i: 'brand', t: 'الهوية البصرية', d: 'تصميم الشعارات وبناء هويات العلامات التجارية' },
        { i: 'ai', t: 'صناعة المحتوى بالذكاء الاصطناعي', d: 'إنتاج الصور والفيديو والنصوص بأدوات الذكاء الاصطناعي' },
      ],
      langs: 'اللغات',
      languages: [
        { t: 'العربية', d: 'لغة أم' },
        { t: 'الإنجليزية', d: 'متوسط' },
      ],
    },
    design: {
      kicker: 'هويات وصفحات عمل',
      title: 'التصميم والهوية البصرية',
      text: 'إلى جانب البرمجة، أصمم هويات بصرية وأدير صفحات عمل.',
      visit: 'زيارة الصفحة',
      brands: [
        { id: 'trendnium', t: 'Trendnium', tag: 'Digital Growth Accelerated', d: 'صفحة مخصصة للخدمات البرمجية ودورات البرمجة، تقدّم حلولاً رقمية وتعليماً لمن يرغب في دخول عالم البرمجة.', href: 'https://instagram.com/trendnium' },
        { id: 'bahthak', t: 'بحثك', tag: 'Bahthak', d: 'صفحة مخصصة لخدمات بحوث تخرج الطلاب، وخدمات التقديم، والتقارير، والمشاريع البرمجية، إلى جانب خدمات ثانوية أخرى.', href: 'https://instagram.com/_bahthak' },
      ],
    },
    faq: { kicker: 'أسئلة شائعة', title: 'أسئلة يطرحها الزوّار' },
    contact: {
      kicker: 'تواصل',
      title: 'لنبنِ مشروعك القادم معاً',
      text: 'لديك فكرة نظام أو تطبيق أو تحتاج إحدى خدماتي؟ راسلني وسأرد عليك بأسرع وقت.',
      whatsapp: 'راسلني على واتساب',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      follow: 'تابعني',
      copy: 'نسخ',
      copied: 'تم النسخ',
    },
    footer: { rights: 'جميع الحقوق محفوظة', top: 'العودة للأعلى', privacy: 'سياسة الخصوصية' },
    notFound: { title: 'الصفحة غير موجودة', text: 'ربما تغيّر الرابط. عد إلى الصفحة الرئيسية.', home: 'الصفحة الرئيسية' },
  },
  en: {
    dir: 'ltr',
    name: 'Sajjad Nadhim',
    altName: 'سجاد ناظم',
    title: 'Sajjad Nadhim — Software Developer in Baghdad, Iraq',
    description: 'Sajjad Nadhim, a software developer in Baghdad, builds Arabic-first desktop and mobile apps, with five apps published on the Microsoft Store.',
    brandSub: 'Computer Techniques Engineer',
    skip: 'Skip to content',
    nav: { about: 'About', services: 'Services', projects: 'Projects', videos: 'Videos', skills: 'Skills', journey: 'Journey', contact: 'Contact' },
    cv: 'CV',
    cvHref: '/en/cv/',
    switchLabel: 'العربية',
    switchHref: '/ar/',
    themeLabel: 'Toggle light and dark mode',
    menu: 'Menu',
    palette: 'Quick search',
    palettePlaceholder: 'Search sections and projects…',
    paletteEmpty: 'No results',
    paletteGroups: { sections: 'Sections', projects: 'Projects', actions: 'Actions' },
    actions: { theme: 'Toggle light/dark mode', lang: 'التبديل إلى العربية', whatsapp: 'Message on WhatsApp', email: 'Send an email', cv: 'Open CV' },
    hero: {
      role: 'Software Developer · Desktop & Mobile',
      lead: 'Engineer and software developer building computer systems, desktop and mobile apps that meet real business needs, with apps published on the Microsoft Store.',
      ctaProjects: 'View my work',
      ctaWhatsapp: 'Chat on WhatsApp',
      location: 'Baghdad, Iraq',
      available: 'Available for new projects',
      scroll: 'Scroll',
    },
    store: {
      kicker: 'Officially published',
      title: 'My apps on the Microsoft Store',
      text: 'Arabic-first, offline Windows apps that passed Microsoft certification and are ready to download.',
      all: 'All my apps on the Store',
      get: 'Get it from Microsoft Store',
      getShort: 'Get',
    },
    about: {
      kicker: 'Who I am',
      title: 'About me',
      bio: 'Engineer and software developer experienced in building a range of computer systems and desktop and mobile applications, and in designing software solutions that meet practical and business needs. Skilled in programming, AI-assisted product design, user interface design, and developing digital solutions that improve work efficiency. Also experienced in creative design and digital marketing, continuously applying modern technologies to build professional, reliable systems and applications, with a focus on quality, innovation, and results.',
      objectiveTitle: 'Career objective',
      objective: 'Computer techniques engineer seeking to apply my technical and programming skills to building innovative digital solutions and products.',
      interestsTitle: 'Open to',
      interests: ['International remote roles', 'Local companies', 'Government entities', 'Freelance work'],
      principlesTitle: 'How I build',
      principles: [
        { t: 'Works offline', d: 'Your data stays on your machine and the system keeps working without a network.' },
        { t: 'Arabic-first', d: 'Right-to-left interfaces designed for the people who use them.' },
        { t: 'Data protected', d: 'Backup, restore, encryption and an audit trail for every action.' },
      ],
    },
    services: {
      kicker: 'What I offer',
      title: 'Services',
      text: 'From system idea to release, from visual identity to training.',
      pillars: {
        build: { t: 'Build & develop', d: 'Systems and apps for desktop, mobile and the browser.' },
        create: { t: 'Design & marketing', d: 'Interfaces, identities and content that win your audience.' },
        teach: { t: 'Training & mentoring', d: 'Hands-on courses and graduation project support.' },
        more: { t: 'More services', d: 'Practical solutions tailored to what you need.' },
      },
      related: 'Related work',
    },
    projects: {
      kicker: 'My work',
      title: 'Projects',
      text: 'Systems and apps I designed and built myself, with a focus on reliability and data protection.',
      filters: { all: 'All', store: 'On Microsoft Store', completed: 'Completed', development: 'In development', limited: 'Limited release' },
      filterLabel: 'Filter projects',
      status: { store: 'On Microsoft Store', development: 'In development', limited: 'Limited release', completed: 'Completed' },
      open: 'Project details',
      techFilter: 'Projects using',
      clear: 'Clear filter',
    },
    videos: videoText.en,
    project: {
      back: 'All projects',
      role: 'My role',
      platform: 'Platform',
      status: 'Status',
      tech: 'Technologies',
      features: 'Key features',
      screens: 'Screenshots',
      noScreens: 'Screenshots coming soon. This project is in development.',
      download: 'Direct download (APK)',
      openApp: 'Open the app',
      github: 'Project page on GitHub',
      prev: 'Previous',
      next: 'Next',
      close: 'Close',
      interested: 'Need something similar?',
      interestedText: 'Tell me your idea and I will suggest the best solution.',
    },
    skills: {
      kicker: 'Skills',
      title: 'Skills & Technologies',
      text: 'Each technology links to the projects where I actually used it. Click one to see its projects.',
      soft: 'Soft skills',
      tools: 'Tools',
      creative: 'Design & creative',
    },
    journey: {
      kicker: 'Journey',
      title: 'Experience & Education',
      present: 'Present',
      supporting: 'Supporting skills: page management, digital marketing and ad campaign management, visual content production and video editing.',
      jobs: [
        { when: '2021 — Present', t: 'Freelance Software Developer', at: 'Self-employed' },
        { t: 'President', at: 'Al-Ruwad Foundation for Self-Development Publications' },
      ],
      degree: { when: '2020/2021', t: "Bachelor's in Computer Techniques Engineering", at: "Imam Ja'afar Al-Sadiq University" },
      courses: 'Courses',
      courseList: [
        { i: 'code', t: 'Programming', d: 'Desktop, web and mobile app development' },
        { i: 'brand', t: 'Visual Identity', d: 'Logo design and brand identity systems' },
        { i: 'ai', t: 'AI Content Creation', d: 'Producing images, video and copy with AI tools' },
      ],
      langs: 'Languages',
      languages: [
        { t: 'Arabic', d: 'Native' },
        { t: 'English', d: 'Intermediate' },
      ],
    },
    design: {
      kicker: 'Identities & business pages',
      title: 'Design & Visual Identity',
      text: 'Alongside programming, I design visual identities and manage business pages.',
      visit: 'Visit page',
      brands: [
        { id: 'trendnium', t: 'Trendnium', tag: 'Digital Growth Accelerated', d: 'A page dedicated to software services and programming courses, offering digital solutions and teaching for those who want to enter programming.', href: 'https://instagram.com/trendnium' },
        { id: 'bahthak', t: 'Bahthak', tag: 'بحثك', d: 'A page dedicated to graduation research services for students, application services, reports, and software projects, along with other secondary services.', href: 'https://instagram.com/_bahthak' },
      ],
    },
    faq: { kicker: 'FAQ', title: 'Common questions' },
    contact: {
      kicker: 'Contact',
      title: "Let's build your next project",
      text: 'Have an idea for a system or app, or need one of my services? Message me and I will get back to you quickly.',
      whatsapp: 'Message me on WhatsApp',
      email: 'Email',
      phone: 'Phone',
      follow: 'Follow me',
      copy: 'Copy',
      copied: 'Copied',
    },
    footer: { rights: 'All rights reserved', top: 'Back to top', privacy: 'Privacy policy' },
    notFound: { title: 'Page not found', text: 'The link may have changed. Head back to the home page.', home: 'Home page' },
  },
} as const;

// Skills: each technology lists the project ids where it was used.
export const skillGroups: { t: T; items: { name: string | T; p: string[] }[] }[] = [
  { t: { ar: 'اللغات', en: 'Languages' }, items: [
    { name: 'JavaScript', p: ['leave', 'incidents', 'loadlog'] },
    { name: 'TypeScript', p: ['monabbih'] },
    { name: 'Dart', p: ['energyflow', 'archive', 'innerfire'] },
    { name: 'Python', p: ['studio'] },
    { name: 'SQL', p: [] },
    { name: 'HTML / CSS', p: ['leave'] },
  ] },
  { t: { ar: 'سطح المكتب', en: 'Desktop' }, items: [
    { name: 'Electron', p: ['leave', 'incidents', 'loadlog'] },
    { name: 'Flutter Desktop', p: ['energyflow', 'archive'] },
    { name: 'Fluent UI', p: ['energyflow'] },
    { name: 'Win32 / FFI', p: ['energyflow'] },
  ] },
  { t: { ar: 'الهواتف الذكية', en: 'Mobile' }, items: [
    { name: 'Flutter (Android)', p: ['innerfire'] },
    { name: 'Riverpod', p: ['energyflow', 'archive', 'innerfire'] },
  ] },
  { t: { ar: 'قواعد البيانات', en: 'Databases' }, items: [
    { name: 'SQLite', p: ['leave', 'energyflow', 'incidents', 'innerfire', 'loadlog', 'studio', 'monabbih'] },
    { name: { ar: 'تشفير AES-256', en: 'AES-256 encryption' }, p: ['energyflow'] },
    { name: 'Isar', p: ['archive'] },
    { name: 'PostgreSQL', p: ['inventory'] },
  ] },
  { t: { ar: 'الويب والخلفية', en: 'Web & Backend' }, items: [
    { name: 'React', p: ['inventory', 'monabbih'] },
    { name: 'NestJS', p: ['inventory'] },
    { name: 'PWA', p: ['inventory', 'menu'] },
    { name: 'Tailwind', p: ['monabbih'] },
  ] },
  { t: { ar: 'الذكاء الاصطناعي والأتمتة', en: 'AI & Automation' }, items: [
    { name: { ar: 'أنظمة الوكلاء الذكيين', en: 'AI agent systems' }, p: ['studio'] },
    { name: 'pytest / Ruff', p: ['studio'] },
  ] },
  { t: { ar: 'التقارير', en: 'Reporting' }, items: [
    { name: 'Excel', p: ['leave', 'energyflow', 'incidents', 'archive', 'loadlog', 'entitleflow'] },
    { name: 'PDF', p: ['archive', 'innerfire'] },
    { name: { ar: 'الرسوم البيانية', en: 'Charts' }, p: ['energyflow', 'incidents', 'archive', 'innerfire', 'loadlog', 'entitleflow'] },
  ] },
  { t: { ar: 'التغليف والنشر', en: 'Packaging & Release' }, items: [
    { name: 'Microsoft Store (MSIX)', p: ['leave', 'energyflow', 'loadlog', 'archive', 'incidents'] },
    { name: 'NSIS / Inno Setup', p: ['leave', 'energyflow', 'incidents', 'loadlog'] },
  ] },
];

export const tools = ['Git / GitHub', 'Visual Studio Code', 'Android Studio', 'Claude', 'Google AI Studio', 'Antigravity'];
export const creativeTools = ['Illustrator', 'Photoshop', 'InDesign', 'Premiere Pro', 'Lightroom', 'Canva'];
export const softSkills: TL = {
  ar: ['حل المشكلات والتفكير التحليلي', 'الإبداع والابتكار', 'سرعة التعلم والتكيف', 'إدارة الوقت وتنظيم المهام', 'التواصل الفعّال', 'الاهتمام بالتفاصيل'],
  en: ['Problem solving and analytical thinking', 'Creativity and innovation', 'Fast learning and adaptability', 'Time and task management', 'Effective communication', 'Attention to detail'],
};
export const marquee = ['Electron', 'Flutter', 'Dart', 'JavaScript', 'TypeScript', 'Python', 'React', 'NestJS', 'SQLite', 'PostgreSQL', 'Riverpod', 'Node.js', 'MSIX', 'PWA', 'Fluent UI', 'Excel', 'Claude'];

export const tx = (v: string | T, lang: Lang) => (typeof v === 'string' ? v : v[lang]);
export const isPhone = (p: Project) => p.platform === 'Android' || p.platform === 'Mobile';
export const projectTitle = (p: Project, lang: Lang) => (lang === 'ar' ? p.nameAr : p.name);
export const projectSub = (p: Project, lang: Lang) => (lang === 'ar' ? p.name : p.nameAr);
export const projectCover = (p: Project) => (p.screens[0] ? `/assets/img/${p.screens[0]}.webp` : null);
export const projectThumb = (p: Project) => (p.screens[0] ? `/assets/img/${p.screens[0]}-t.webp` : null);
export const projectIcon = (p: Project) => (p.icon ? `/assets/img/${p.icon}.webp` : null);
// Image description, e.g. "Holidays: Audit log of system activity in dark mode"
export const screenAlt = (p: Project, screen: string, lang: Lang) => {
  const text = screens[screen]?.[lang];
  if (!text) throw new Error(`screens.json has no description for "${screen}"`);
  return `${projectTitle(p, lang)}: ${text}`;
};
