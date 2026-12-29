# تدقيق ظهور الموقع (SEO / AEO)

آخر تحديث: 2026-12-30 · الفرع: `docs-and-seo-phase2` · الموقع: https://sajadmssa.github.io/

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
| `/ar/` (5 قياسات) | قبل | 99–100 | 93 | 100 | 92 |
| `/ar/` (5 قياسات) | بعد | 99–100 | 97 | 100 | 100 |
| `/en/` (قياس واحد) | بعد | 100 | 97 | 100 | 100 |
| `/ar/projects/leave/` (قياس واحد) | قبل | 92 | 96 | 100 | 100 |
| `/ar/projects/leave/` (قياس واحد) | بعد | 92 | 96 | 100 | 100 |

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
| لا أسئلة شائعة | قسم ظاهر من 10 أسئلة قبل «تواصل» | `src/components/Faq.astro` |

## 3. ما بقي

1. **تباين الألوان (يحتاج قرار المالك):**
   - زر واتساب: أبيض على `#1fae5b` بنسبة 2.89، والمطلوب 4.5. وهو الفحص الوحيد الفاشل في الوضع الداكن.
   - الوضع الفاتح: الذهبي `#a97c22` على الخلفية بنسبة 3.53، وأزرار تصفية الفيديو بنسبة 4.3.
2. **قائمة الأسئلة:** القائمة المعتمدة الأصلية غير موجودة، فصيغت الأسئلة أدناه من محتوى الموقع وتنتظر مراجعة المالك.
3. **CodeRabbit:** لم يعمل، لأنه يحتاج تسجيل دخول أو مفتاح API. جرت مراجعة يدوية للفروقات بدلاً منه.
4. **بعد الدمج والنشر:** خطوات القسم 4.

### الأسئلة الشائعة المنشورة في الفرع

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

## 4. كيف تتحقق بنفسك (بعد الدمج والنشر)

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
افتح https://pagespeed.web.dev/ وافحص `https://sajadmssa.github.io/ar/index.html` على Mobile، ثم قارن بخط الأساس الرسمي أعلاه. المتوقع: SEO ‏100، وإتاحة الوصول نحو 97 إلى أن يُحل تباين زر واتساب.

## 5. تطبيقات المتجر

| التطبيق | معرّف Microsoft Store |
|---|---|
| Incident Log | [9N23MZ37247S](https://apps.microsoft.com/detail/9N23MZ37247S) |
| Holidays | [9NSC346R4VF8](https://apps.microsoft.com/detail/9NSC346R4VF8) |
| EnergyFlow | [9NX725D4DJ6V](https://apps.microsoft.com/detail/9NX725D4DJ6V) |
| FireLog | [9NWZL5XW2W87](https://apps.microsoft.com/detail/9NWZL5XW2W87) |
| Loads | [9PHP1ZB829VT](https://apps.microsoft.com/detail/9PHP1ZB829VT) |
