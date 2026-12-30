# تدقيق ظهور الموقع (SEO / AEO)

آخر تحديث: 2026-12-30 · الحالة: **مدموج في `main` ومنشور** · الموقع: https://sajadmssa.github.io/

> أُعيد إنشاء هذا الملف من نتائج التدقيق التي أرسلها المالك، لأن الأصل لم يكن في المستودع.

## 1. خط الأساس

### رسمي (PSI)

[تقرير PageSpeed Insights](https://pagespeed.web.dev/analysis/https-sajadmssa-github-io-ar-index-html/76ca9x8z16pql7e3gyuzxm?form_factor=mobile) للهاتف، صفحة `/ar/index.html`، بتاريخ 2026-12-29 (UTC)، Lighthouse 13.9.0:

| الأداء | إتاحة الوصول | أفضل الممارسات | SEO |
|---|---|---|---|
| 100 | 93 | 100 | 92 |

الإعدادات المسجلة في التقرير: Moto G Power (2022)، زمن استجابة 150ms، سرعة 1638.4Kbps، وإبطاء معالج **1.2x** وليس 4x.
الفحوص الفاشلة: `color-contrast` و`target-size` و`crawlable-anchors`.

### نسبي (محلي)

Lighthouse 13 على نسخة مبنية محلياً بالإعدادات نفسها. يصلح للمقارنة قبل/بعد فقط، ولا يحل محل PSI.

| الصفحة | | الأداء | إتاحة الوصول | أفضل الممارسات | SEO |
|---|---|---|---|---|---|
| `/ar/` | قبل المرحلة الثانية (5 قياسات) | 99–100 | 93 | 100 | 92 |
| `/ar/` | بعد الدفعات A وB وC (5 قياسات) | 99–100 | 97 | 100 | 100 |
| `/ar/` | **بعد إصلاح الألوان (3 قياسات)** | 98–99 | **100** | 100 | **100** |
| `/en/` | بعد الدفعات A وB وC (قياس واحد) | 100 | 97 | 100 | 100 |
| `/en/` | **بعد إصلاح الألوان (3 قياسات)** | 99–100 | **100** | 100 | **100** |
| `/ar/projects/leave/` | قبل المرحلة الثانية (قياس واحد) | 92 | 96 | 100 | 100 |
| `/ar/projects/leave/` | **بعد إصلاح الألوان (3 قياسات)** | 92 | **100** | 100 | **100** |

الخادم المحلي ضغط الملفات بـgzip كما يفعل GitHub Pages. دون الضغط تنخفض درجة الأداء وتتذبذب (88–97).

## 2. ما أُنجز

| المشكلة | الإصلاح | الملف |
|---|---|---|
| ‏`x-default` يشير إلى `/` | يشير إلى النسخة العربية من الصفحة نفسها | `src/layouts/Base.astro` |
| خريطة الموقع تضم صفحة التحويل `/` وبلا `x-default` | 26 صفحة قابلة للفهرسة، لكل منها ar وen وx-default | `src/pages/sitemap.xml.ts` |
| صفحة `/` تعلن نفسها صفحة أصلية | ‏canonical إلى `/ar/` | `src/pages/index.astro` |
| صفحة 404 قابلة للفهرسة | ‏`noindex` | `src/pages/404.astro` |
| رابط بلا `href` في مشغّل الفيديو | رابط القناة افتراضياً، ثم رابط الفيديو المفتوح | `src/components/Reels.astro` |
| لا رابط ليوتيوب | في قسم الفيديوهات والتواصل والتذييل | `src/data/site.ts` |
| عناوين وأوصاف عامة | عنوان ووصف فريدان لكل صفحة مشروع ولكل لغة | `src/data/projects.json` |
| ‏Person مكرر ومبسّط | ‏WebSite وProfilePage وPerson وItemList في الرئيسية، وSoftwareApplication لكل مشروع | `src/data/schema.ts` |
| ‏`sameAs` ناقص | أُضيف YouTube وصفحة الناشر في Microsoft Store | `src/data/schema.ts` |
| لقطات بلا نص بديل | وصف بالعربية والإنجليزية لـ58 لقطة | `src/data/screens.json` |
| نقاط المعرض أصغر من 24px | مساحة لمس 24px والنقطة بحجمها السابق | `src/components/Reels.astro` |
| نصوص المعرض تبهت مع التمرير | التلاشي للبطاقات فقط، دون تغيير لون | `src/components/Reels.astro` |
| تباين زر واتساب والنص الذهبي وأزرار تصفية الفيديو | ألوان أغمق وفق قرار المالك (القسم 3) | `src/styles/global.css` وملفات المكوّنات |
| لا أسئلة شائعة | قسم ظاهر من 10 أسئلة قبل «تواصل» | `src/components/Faq.astro` |

## 3. قرارات المالك (2026-12-30)

| العنصر | قبل | بعد | التباين |
|---|---|---|---|
| خلفية زر واتساب (الأزرار والزر العائم، في الوضعين) | `#1fae5b` | `#15803d` | 2.89 ← 5.02 |
| النص الذهبي، الوضع الفاتح | `#a97c22` | `#8a661c` | 3.53 ← 4.95 على خلفية الصفحة، و4.54 على أغمق خلفية مقيسة |
| أرقام عدّاد المهارات، الوضع الفاتح | `#a97c22` | `#7e5c19` | 2.81 ← 4.57 (خلفيتها مظللة بالذهبي) |
| الرقم داخل أزرار تصفية المشاريع غير المحددة، الوضع الفاتح | `#5d6c7a` | `#52606c` | 4.3 ← 5.15 بحساب axe، و3.76 ← 4.51 على أغمق خلفية مقيسة |
| الرقم نفسه، الوضع الداكن | `#93a3b5` | `#93a3b5` (بلا تغيير) | 6.19 بحساب axe، و5.13 على أسوأ خلفية مقيسة. القيمة 4.41 المذكورة سابقاً قيست أثناء حركة الانتقال |
| نص أزرار تصفية الفيديو، الوضع الفاتح | `#5d6c7a` | `#586674` | 4.3 ← 4.7، و4.54 على أغمق خلفية مقيسة |

- لم تتغير الأيقونات والحدود والخلفيات الذهبية، ولا نص زر واتساب الأبيض، ولا هالته الخضراء.
- لم يبلّغ axe عن أي مخالفة WCAG A/AA في `/ar/` و`/en/` وصفحتي مشروعين، بالوضعين الفاتح والداكن. ولأن axe لا يقيس النص فوق التدرجات، قيست خلفيات النصوص المعدّلة من لقطات الشاشة.
- مستوى الإنجليزية «متوسط / Intermediate» في قسم المسيرة وصفحتي السيرة وملفي PDF.
- بقي نقل تلاشي معرض الفيديو من `.rl-rig` إلى الحاوية الخارجية `.rl-stage`، ليبقى تأثير 3D أثناء الظهور.

### حالة الأسئلة الشائعة

- **النص:** نهائي وفق الحقائق المتاحة، ويُستبدل حرفياً عند وصول تعديلات المالك الأخيرة.
- **أكدها المالك:** الشهادة والجامعة، بغداد، عمل برامج المتجر دون إنترنت، النسخ الاحتياطي والتشفير وسجل التدقيق، الدورات ودعم مشاريع التخرج، الجهات الحكومية، قائمة التقنيات.
- **وُجدت في نصوص الموقع:** العمل الحر، الخدمات، البرامج الخمسة على Microsoft Store، الواجهات العربية، تنزيل InnerFire بصيغة APK، التواصل عبر واتساب والبريد، العمل عن بُعد ومع الشركات المحلية.
- **ادعاءات محذوفة أو بانتظار التأكيد:** لا شيء.
- **الترميز:** لا يوجد FAQPage في الموقع ولم يُضف.

### اسم الشهادة

قرار المالك: Computer Techniques Engineering في كل النصوص الإنجليزية. فُحص الموقع والسيرة وملفا PDF والأسئلة، وكانت كلها بهذا الاسم.

### دفتر ضماناتي (My Warranties)

- **الاسم (قرار المالك):** «دفتر ضماناتي» بالعربية وMy Warranties بالإنجليزية. أُزيل الاسم الإنجليزي السابق من الموقع.
- **النوع (قرار المالك):** تطبيق ويب يعمل من المتصفح ويمكن تثبيته على الهاتف. خانة المنصة: Web (PWA)، كبقية تطبيقات الويب في الموقع.
- **أُضيف:** زر «افتح التطبيق / Open the app» في صفحة المشروع، ومرشح «مكتمل / Completed» في قسم المشاريع.

- الحالة: **مكتمل**، في الشارة وصفحة المشروع والوصف والبيانات المنظمة والأسئلة.
- الرابط https://my-warranties.engsajjad.workers.dev فُحص في 2026-12-30: يفتح في وضع الضيف دون تسجيل دخول أو رمز. تظهر أول مرة نافذة لاختيار الدولة والموافقة على الشروط. أُضيف الرابط إلى السؤال السابع.

## 4. ما بقي

| البند | الحالة |
|---|---|
| تعديلات المالك الأخيرة على الأجوبة | **pending owner review** (لم تصل بعد) |
| تسمية زر البحث والشعار في شريط الحاسوب | ملاحظة axe سابقة (`label-content-name-mismatch`): الاسم المقروء آلياً لا يطابق النص الظاهر. تُركت دون تغيير بقرار المالك |
| موضع زر واتساب العائم | ملاحظة axe سابقة (`region`، من أفضل الممارسات): الزر خارج أقسام الصفحة. تُركت دون تغيير بقرار المالك |
| معرض الفيديو 3D (`.rl-rig`) | **owner to confirm on mobile** (يؤكده المالك على الهاتف) |
| CodeRabbit | **لم يُشغَّل** (مؤجل بقرار المالك) |
| الدمج في `main` والنشر | **تمّا** في 2026-12-30 (commit الدمج `58de929`). نجح النشر في GitHub Actions، وطابقت الملفات المنشورة النسخة المختبرة |
| Search Console وRich Results وPSI | بانتظار المالك، وفق القسم 5 |

### الأسئلة الشائعة المنشورة (pending owner review)

الأجوبة في `src/data/faq.json`.

1. من هو سجاد ناظم؟ / Who is Sajjad Nadhim?
2. ما الخدمات التي يقدمها؟ / What services does he offer?
3. ما البرامج المنشورة على Microsoft Store؟ / Which apps are on the Microsoft Store?
4. هل تعمل برامج Microsoft Store دون إنترنت؟ / Do the Microsoft Store apps work offline?
5. هل واجهات البرامج عربية؟ / Are the app interfaces in Arabic?
6. كيف تُحمى البيانات داخل البرامج؟ / How do the apps protect data?
7. هل يطوّر تطبيقات للهواتف؟ / Does he build mobile apps?
8. ما التقنيات التي يستخدمها؟ / Which technologies does he use?
9. هل يقدّم دورات أو دعماً لمشاريع التخرج؟ / Does he teach or support graduation projects?
10. كيف أبدأ مشروعاً معه؟ / How do I start a project with him?

## 5. كيف تتحقق بنفسك (الموقع منشور الآن)

### Google Search Console
1. **Sitemaps:** أرسل `sitemap.xml`. المتوقع: الحالة Success و26 صفحة مكتشفة.
2. **URL Inspection:** افحص `/ar/` و`/en/` و`/ar/projects/leave/`، ثم Test live URL. المتوقع: URL is available to Google، والصفحة الأصلية المعلنة هي الرابط نفسه. ثم اضغط Request indexing.
3. **Pages:** راجعها بعد أيام إلى أسابيع. ظهور `/` ضمن Page with redirect أو Alternate page with proper canonical tag أمر طبيعي.

### Rich Results Test
افتح https://search.google.com/test/rich-results وافحص `/ar/`. المتوقع: التعرف على ProfilePage دون أخطاء.

- ‏SoftwareApplication لن يكون مؤهلاً لنتيجة منسّقة، لأن Google تشترط سعراً وتقييماً، والموقع لا يذكرهما ولم نخترعهما.
- ‏WebSite وItemList يساعدان على الفهم، ولا نعد بنتيجة منسّقة منهما.
- الأسئلة الشائعة للزوّار وقرّاء الذكاء الاصطناعي. لا يوجد ترميز FAQPage، لأن Google أزالت نتائجه المنسّقة.
- لفحص كل الأنواع استخدم https://validator.schema.org/

### PageSpeed Insights
افتح https://pagespeed.web.dev/ وافحص `https://sajadmssa.github.io/ar/index.html` على Mobile، ثم قارن بخط الأساس الرسمي أعلاه. المتوقع: SEO ‏100، وإتاحة الوصول 100.

## 6. تطبيقات المتجر

| التطبيق | معرّف Microsoft Store |
|---|---|
| Incident Log | [9N23MZ37247S](https://apps.microsoft.com/detail/9N23MZ37247S) |
| Holidays | [9NSC346R4VF8](https://apps.microsoft.com/detail/9NSC346R4VF8) |
| EnergyFlow | [9NX725D4DJ6V](https://apps.microsoft.com/detail/9NX725D4DJ6V) |
| FireLog | [9NWZL5XW2W87](https://apps.microsoft.com/detail/9NWZL5XW2W87) |
| Loads | [9PHP1ZB829VT](https://apps.microsoft.com/detail/9PHP1ZB829VT) |

## 7. صور المعاينة (2026-12-30)

التُقطت من معاينة محلية (`astro preview`) بـPlaywright (Chromium)، بمقاسي 390x844 و1440x900 وdeviceScaleFactor 2. محفوظة محلياً في مجلد `preview/` وأُرسلت إلى المالك، وليست ضمن المستودع. لا تظهر فيها صور فيديوهات YouTube المصغّرة لأن بيئة الالتقاط تحجبها.

- `preview/faq-q7-ar-desktop-dark.png`
- `preview/faq-q7-ar-desktop-light.png`
- `preview/faq-q7-ar-mobile-dark.png`
- `preview/faq-q7-ar-mobile-light.png`
- `preview/faq-q7-en-desktop-dark.png`
- `preview/faq-q7-en-desktop-light.png`
- `preview/faq-q7-en-mobile-dark.png`
- `preview/faq-q7-en-mobile-light.png`
- `preview/home-ar-desktop-dark.png`
- `preview/home-ar-desktop-light.png`
- `preview/home-ar-mobile-dark.png`
- `preview/home-ar-mobile-light.png`
- `preview/home-en-desktop-dark.png`
- `preview/home-en-desktop-light.png`
- `preview/home-en-mobile-dark.png`
- `preview/home-en-mobile-light.png`
- `preview/projects-ar-all-desktop-dark.png`
- `preview/projects-ar-all-mobile-dark.png`
- `preview/projects-ar-completed-desktop-dark.png`
- `preview/projects-ar-completed-mobile-dark.png`
- `preview/warranty-ar-desktop-dark.png`
- `preview/warranty-ar-desktop-light.png`
- `preview/warranty-ar-mobile-dark.png`
- `preview/warranty-ar-mobile-light.png`
