# دليل مستودعات ZoZoPeak بالعربية

هذا الدليل يجمع **15 مستودعًا عامًا** في حساب `zozopeak-dev`. لكل مشروع شرح عربي وطريقة تجربة ورابط معاينة. لا يتضمن الدليل المستودعات الخاصة.

**المعاينة المباشرة** تعني واجهة منشورة يمكن فتحها وتجربتها. **لقطة التجربة** تعني نتيجة فعلية من تشغيل محلي أو اختبارات بمحاكاة؛ ليست موقعًا يعمل عند فتح الصورة. إضافات فروع التطوير لا تظهر بالضرورة في نسخة المشروع الأصلية المنشورة.

## التصميم والواجهات

| المشروع | ماذا يفعل وكيف أجرّبه؟ | المعاينة |
| --- | --- | --- |
| [Workflow Studio](https://github.com/zozopeak-dev/agent-workflow-studio) | لوحة عربية وإنجليزية لتجربة تدفق عمل فيه مهام مترابطة، موافقة ورفض وإعادة إرسال. اختر قالبًا واضغط زر العربية. كل الحالات بيانات تجريبية ولا تُشغّل وكلاء حقيقيين. | [معاينة مباشرة](https://zozopeak-dev.github.io/agent-workflow-studio/) · [لقطة تجربة](workflow-studio-seo-review.png) |
| [Button Evolution](https://github.com/zozopeak-dev/button-evolution) | مكتبة لمقارنة أشكال الأزرار الأصلية والمطوّرة. جرّب البحث والتصنيفات في المعرض. فرع التطوير يضيف مقارنة تفاعلية وزرًا للواجهة العربية. | [المعرض الأصلي المباشر](https://yazanzozopeak.github.io/button-evolution/) · [لقطة فرع التطوير](button-interaction-desktop-trial.png) |
| [Design Chronicle](https://github.com/zozopeak-dev/design-chronicle) | قالب لصفحة تعريف ومنتج باشتراكات ولوحة حساب. فرع التطوير يضيف نموذجًا لتقدير تكلفة عدد مقاعد الفريق؛ بياناته وأسعاره نموذجية وليست عرضًا للبيع. | [لقطة حاسبة المقاعد](chronicle-seat-planner-dashboard.png) |
| [Design Signal](https://github.com/zozopeak-dev/design-signal-public) | قالب معرض أعمال متجاوب بطابع خمري فاتح وداكن. النسخة الأصلية تعرض صفحة الهولندية والإنجليزية؛ وفرع التطوير يضيف بحث المشاريع وتصفيتها وتفاصيلها. | [القالب الأصلي المباشر](https://yazanzopeak.github.io/design-signal-public/) · [لقطة فرع التطوير](design-signal-project-details-trial.png) |
| [Three.js](https://github.com/zozopeak-dev/three.js) | مكتبة JavaScript للرسم ثلاثي الأبعاد. في مثال الفرع التجريبي، بدّل المادة أو زاوية الكاميرا وشاهد أجزاء النموذج في العرض المتفكك. | [لقطة تجربة الواجهة الثلاثية](spatial-ui-material-trial.png) |
| [ZoZo Code Loops](https://github.com/zozopeak-dev/zozo-code-loops) | تجارب حركة عمودية مبنية بالكود. لقطة الغلاف من رسم ليساجو دوري؛ المعاينة صورة وليست تشغيلًا للفيديو. | [غلاف تجربة ليساجو](lissajous-weave-cover.png) |

## بايثون والفيديو وتحسين الظهور في البحث

| المشروع | ماذا يفعل وكيف أجرّبه؟ | المعاينة |
| --- | --- | --- |
| [Advertools](https://github.com/zozopeak-dev/advertools) | مكتبة بايثون لتحليل بيانات البحث والمواقع. فروع العمل تضيف فحوصًا تعمل على ملفات محفوظة، مثل روابط اللغات المتبادلة والروابط الداخلية. لا تعتبر نجاح الفحص إثباتًا للفهرسة. | [لقطة فحص hreflang](hreflang-reciprocity-qa-trial.png) · [مصدر المثال](https://github.com/zozopeak-dev/advertools/commit/67a1f83e0b9bafa7baa2bdc970a495854f62d800) |
| [PyAV](https://github.com/zozopeak-dev/PyAV) | ربط بايثون مع FFmpeg لقراءة الصوت والفيديو. مثال الستيريو يقارن الإشارة بعد دمج القناتين بالتساوي على ملف FLAC محلي، ويفرق بين تلاشي الصوت والهدوء. | [لقطة تجربة الصوت](stereo-mono-compatibility-review-trial.png) · [مصدر المثال](https://github.com/zozopeak-dev/PyAV/commit/7cd3d7503225522be31cd5064056461d898952b7) |
| [PySubs2](https://github.com/zozopeak-dev/pysubs2) | مكتبة لتعديل ملفات الترجمة. المثال المقارن يكشف فرق التوقيت عند تحويل SRT إلى ASS وإعادة تحميله، من دون تغيير الملف الأصلي. | [لقطة تجربة التوقيت](subtitle-timestamp-quantization-trial.png) · [مصدر المثال](https://github.com/zozopeak-dev/pysubs2/commit/274511ddc9a535cf9c7028ee2607a2c8625c973c) |
| [Frame Window Calculator](https://github.com/zozopeak-dev/frame-window-calculator) | احسب مدة نطاق إطارات فيديو محليًا. يحسب إطار البداية ولا يحسب إطار النهاية، ويميّز بين الوقت الفعلي وعدّاد الإطارات. فرع التطوير يضيف تجربة Drop Frame. | [لقطة تجربة Drop Frame](drop-frame-ranges-desktop.png) |
| [ZoZoPeak Devkit](https://github.com/zozopeak-dev/zozopeak-devkit-public) | أدوات بايثون لمراجعة ملفات HTML وتغذيات RSS أو Atom المحفوظة. المثال يفحص عنوان الصفحة والوصف وبيانات أخرى محليًا، ولا يفتح صفحات الإنترنت أو ينشرها. | [لقطة ناتج فحص ملف محلي](devkit-offline.png) |

## تيليجرام

| المشروع | ماذا يفعل وكيف أجرّبه؟ | المعاينة |
| --- | --- | --- |
| [Python Telegram Bot](https://github.com/zozopeak-dev/python-telegram-bot) | مكتبة لإنشاء بوتات تيليجرام. مثال نصاب المراجعة يسجل موافقات بحسب الفئة والنسخة، باستخدام واجهة Bot API وهمية لا ترسل رسائل. | [لقطة تجربة النصاب](review-quorum-desk-trial-1.png) · [مصدر المثال](https://github.com/zozopeak-dev/python-telegram-bot/commit/5cf03f8d9101fbd34a0476125deb74e2474275e6) |
| [Nana](https://github.com/zozopeak-dev/nana-assistant-public) | مثال مساعد تيليجرام بالعربية على Cloudflare Workers، مخصص لمستخدم واحد. المعاينة من اختبارات محلية تحاكي تيليجرام وGemini؛ ليست بوتًا منشورًا. | [لقطة الاختبارات المحلية](nana-offline.png) |

## PawDealDesk

| المشروع | ماذا يفعل وكيف أجرّبه؟ | المعاينة |
| --- | --- | --- |
| [PawDealDesk Calculator](https://github.com/zozopeak-dev/pawdealdesk-calculator-demo) | حاسبة شحن وكوبونات تعمل محليًا في المتصفح. تستخدم قواعد مؤرشفة للشرح فقط؛ ليست عروضًا حالية ولا تبدأ عملية شراء. | [لقطة الحاسبة](pawdealdesk-calculator-sample.png) |
| [PawDealDesk Site](https://github.com/zozopeak-dev/pawdealdesk-site-public) | صفحة ثابتة فيها قائمة تساعد على مراجعة طلبات الاشتراك في الشحن. يمكن فتح `index.html` محليًا؛ هذه عيّنة بلا تتبّع أو روابط شراء. | [لقطة الصفحة](pawdealdesk-site-sample.png) |
