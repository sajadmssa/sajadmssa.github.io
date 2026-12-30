# موقع سجاد ناظم — Sajjad Nadhim

موقع السيرة ومعرض الأعمال، بالعربية والإنجليزية، مبني بـ [Astro](https://astro.build) ومنشور على GitHub Pages:
**https://sajadmssa.github.io/**

## التشغيل على جهازك

يحتاج [Node.js](https://nodejs.org) (الإصدار 22 أو أحدث).

```powershell
npm install
npm run dev
```

ثم افتح `http://localhost:4321`. أي تعديل يظهر فوراً في المتصفح.

لبناء النسخة النهائية ومعاينتها:

```powershell
npm run build
npm run preview
```

## أين أعدّل المحتوى؟

كل النصوص في ملفات البيانات، وكل ملف يحوي اللغتين معاً، فتُبنى الصفحتان العربية والإنجليزية منه تلقائياً:

| الملف | المحتوى |
|---|---|
| `src/data/site.ts` | النبذة، الخدمات (العناوين العامة)، المهارات، الخبرة، التعليم، التواصل، وكل نصوص الواجهة |
| `src/data/projects.json` | المشاريع: الاسم، الحالة، رابط Microsoft Store، الوصف، المميزات، التقنيات، لقطات الشاشة |
| `src/data/services.json` | تفاصيل الخدمات وتوزيعها على المحاور الأربعة |
| `src/data/screens.json` | النص البديل لكل لقطة شاشة |
| `src/data/faq.json` | الأسئلة الشائعة وأجوبتها. الروابط بصيغة `[نص](project:<id>)` أو `[نص](#contact)` |

### إضافة مشروع جديد
1. ضع لقطات الشاشة في `public/assets/img/` بصيغة WebP: نسخة كاملة `name.webp` ونسخة مصغّرة `name-t.webp`.
2. أضف وصف كل لقطة بالعربية والإنجليزية إلى `src/data/screens.json` (يتوقف البناء إن نقص وصف).
3. أضف المشروع إلى `src/data/projects.json`، مع `seo` (عنوان ووصف لمحركات البحث) و`category`. قيم الحالة `status`:
   - `store`: منشور على Microsoft Store (ضع الرابط في `store`).
   - `development`: قيد التطوير.
   - `limited`: إصدار محدود.
   - `completed`: مكتمل.
4. تُنشأ صفحة المشروع تلقائياً في `/ar/projects/<id>/` و`/en/projects/<id>/`.

## البنية

- `src/pages/`: الصفحات (الرئيسية بلغتين، صفحة لكل مشروع، 404، خريطة الموقع).
- `src/components/`: أقسام الصفحة (البداية، Microsoft Store، النبذة، الخدمات، المشاريع، المهارات، المسيرة، التصميم، التواصل).
- `src/scripts/main.ts`: الحركات والتفاعل (تمرير ناعم Lenis، حركات GSAP، البحث السريع Ctrl+K، تصفية المشاريع، الوضع الفاتح/الداكن).
- `src/scripts/hero3d.ts`: المشهد ثلاثي الأبعاد في البداية (Three.js)، يُحمَّل بعد فتح الصفحة ولا يعمل عند تفعيل «تقليل الحركة».
- `src/styles/global.css`: نظام التصميم (الألوان، الوضعان، الأزرار، البطاقات).
- `public/`: ملفات تُنشر كما هي: الصور، الخطوط، ملفات PDF للسيرة، صفحتا السيرة القابلتان للطباعة `ar/cv` و`en/cv`، سياسة الخصوصية.

## النشر

عند الدمج في `main` يبني GitHub Actions الموقع وينشره تلقائياً (`.github/workflows/deploy.yml`).
يلزم مرة واحدة فقط: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
