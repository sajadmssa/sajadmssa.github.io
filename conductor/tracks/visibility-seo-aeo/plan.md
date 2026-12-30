# الخطة: ظهور الموقع (SEO / AEO)

الفرع: `docs-and-seo-phase2` · الحالة: مدموج في `main` ومنشور · آخر تحديث: 2026-12-30

| الدفعة | الحالة | Commit |
|---|---|---|
| A. الفهرسة وSEO | مكتملة | `seo: fix hreflang, sitemap, crawlable anchors` |
| B. البيانات المنظمة | مكتملة | `seo: add structured data` |
| C. إتاحة الوصول وAEO | مكتملة | `a11y and aeo: alt text, contrast, visible FAQ` |
| تباين الألوان (قرار المالك) | مكتملة | `a11y: raise text contrast to 4.5:1` |
| الأسئلة الشائعة ودفتر ضماناتي | مكتملة، بانتظار تعديلات المالك الأخيرة | `content: finalize FAQ answers` |
| اسم تطبيق الضمانات ونوعه | مكتملة | `content: rename warranty app to My Warranties` |
| زر فتح التطبيق ومرشح «مكتمل» | مكتملة | `feat: add open-app button and completed filter` |
| مستوى الإنجليزية | مكتملة | `content: set English level to Intermediate` |
| التوثيق | مكتمل | `docs: update visibility audit and plan` |

## بانتظار المالك
- [x] قرار لون زر واتساب، وتباين الوضع الفاتح
- [ ] تعديلات المالك الأخيرة على الأجوبة (pending owner review)
- [x] اسم الشهادة بالإنجليزية: Computer Techniques Engineering
- [x] دفتر ضماناتي: الاسم الإنجليزي My Warranties، ونوعه تطبيق ويب يعمل من المتصفح ويمكن تثبيته على الهاتف
- [x] زر «افتح التطبيق» ومرشح «مكتمل»
- [x] تباين الرقم داخل أزرار تصفية المشاريع: `#5d6c7a` ← `#52606c` في الوضع الفاتح، والداكن سليم دون تغيير
- [x] صور المعاينة: 24 صورة، والقائمة في `VISIBILITY-AUDIT.md` (القسم 7)
- [ ] ملاحظتا axe السابقتان (تسمية زر البحث والشعار، وموضع زر واتساب): متروكتان بقرار المالك
- [x] حقائق الأسئلة: أكدها المالك أو وُجدت في الموقع، ولم يُحذف شيء
- [x] فحص رابط دفتر ضماناتي: يفتح دون تسجيل دخول
- [ ] تأكيد معرض الفيديو 3D على الهاتف (owner to confirm on mobile)
- [ ] مراجعة CodeRabbit: لم تُشغَّل، مؤجلة بقرار المالك
- [x] دمج الفرع في `main` ونشر الموقع (2026-12-30، commit الدمج `58de929`)
- [ ] التحقق في Search Console وRich Results Test وPageSpeed Insights (الخطوات في `VISIBILITY-AUDIT.md`)
