# دليل معاينات فروع التطوير | ZoZoPeak

**هذا دليل حساب التطوير، وليس بديلًا عن [دليل المشاريع الأصلي](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md).** الدليل الأصلي يجمع 18 مستودعًا عامًا في `yazanzozopeak`. هنا تجد 15 مستودعًا عامًا في `zozopeak-dev`، منها نسخ من خمسة مشاريع هناك. إذا كنت تبحث عن النسخة الأصلية أو مشاريع الحساب الأصلي الأخرى، ابدأ من الدليل الأصلي.

- **تريد تجربة تطوير محددة؟** [فهرس الفروع وطريقة التشغيل](RELEASE_INDEX_AR.md) يفتح الفرع الصحيح، بدل أن يعيدك إلى الصفحة الرئيسية للمكتبة.
- **معاينة مباشرة**: نسخة تعمل في المتصفح. إذا كانت النسخة الأصلية، لن ترى فيها إضافات فرع التطوير.
- **لقطة تجربة**: نتيجة من تشغيل سابق أو اختبار بمحاكاة. الصورة لا تُشغّل الأداة. لا تستخدمها كبديل عن تجربة الفرع نفسه.


## التصميم والواجهات

### Workflow Studio

لوحة عربية وإنجليزية لتجربة تدفق عمل فيه مهام مترابطة، موافقة ورفض وإعادة إرسال. اختر قالبًا واضغط زر العربية. كل الحالات بيانات تجريبية ولا تُشغّل وكلاء حقيقيين.

- [المستودع](https://github.com/zozopeak-dev/agent-workflow-studio)
- [معاينة مباشرة](https://zozopeak-dev.github.io/agent-workflow-studio/) · [لقطة تجربة](workflow-studio-seo-review.png)

### Button Evolution

مكتبة لمقارنة أشكال الأزرار الأصلية والمطوّرة. جرّب البحث والتصنيفات في المعرض. فرع التطوير يضيف مقارنة تفاعلية وزرًا للواجهة العربية.

- [المستودع](https://github.com/zozopeak-dev/button-evolution)
- [المعرض الأصلي المباشر](https://yazanzozopeak.github.io/button-evolution/) · [لقطة فرع التطوير](button-interaction-desktop-trial.png) · [طريقة تشغيل المختبر المحلي](RELEASE_INDEX_AR.md#button-evolution)

### Design Chronicle

قالب لصفحة تعريف ومنتج باشتراكات ولوحة حساب. فرع التطوير يضيف نموذجًا لتقدير تكلفة عدد مقاعد الفريق؛ بياناته وأسعاره نموذجية وليست عرضًا للبيع.

- [المستودع](https://github.com/zozopeak-dev/design-chronicle)
- [لقطة حاسبة المقاعد](chronicle-seat-planner-dashboard.png)

### Design Signal

قالب معرض أعمال متجاوب بطابع خمري فاتح وداكن. النسخة الأصلية تعرض صفحة الهولندية والإنجليزية؛ وفرع التطوير يضيف بحث المشاريع وتصفيتها وتفاصيلها. رابط النسخة المباشرة لم يعمل باستمرار أثناء المراجعة؛ استعمل الفرع المحلي لتجربة التطوير.

- [المستودع](https://github.com/zozopeak-dev/design-signal-public)
- [لقطة فرع التطوير](design-signal-project-details-trial.png) · [طريقة تشغيل الفرع](RELEASE_INDEX_AR.md#design-signal-public)

### Three.js

مكتبة JavaScript للرسم ثلاثي الأبعاد. في مثال الفرع التجريبي، بدّل المادة أو زاوية الكاميرا وشاهد أجزاء النموذج في العرض المتفكك.

- [المستودع](https://github.com/zozopeak-dev/three.js)
- [لقطة تجربة الواجهة الثلاثية](spatial-ui-material-trial.png)

### ZoZo Code Loops

تجارب حركة عمودية مبنية بالكود. لقطة الغلاف من رسم ليساجو دوري؛ المعاينة صورة وليست تشغيلًا للفيديو.

- [المستودع](https://github.com/zozopeak-dev/zozo-code-loops)
- [غلاف تجربة ليساجو](lissajous-weave-cover.png)

## بايثون والفيديو وتحسين الظهور في البحث

### Advertools

مكتبة بايثون لتحليل بيانات البحث والمواقع. فروع العمل تضيف فحوصًا تعمل على ملفات محفوظة، مثل روابط اللغات المتبادلة والروابط الداخلية. لا تعتبر نجاح الفحص إثباتًا للفهرسة.

- [المستودع](https://github.com/zozopeak-dev/advertools)
- [لقطة فحص hreflang](hreflang-reciprocity-qa-trial.png) · [مصدر المثال](https://github.com/zozopeak-dev/advertools/commit/67a1f83e0b9bafa7baa2bdc970a495854f62d800)

### PyAV

ربط بايثون مع FFmpeg لقراءة الصوت والفيديو. مثال الستيريو يقارن الإشارة بعد دمج القناتين بالتساوي على ملف FLAC محلي، ويفرق بين تلاشي الصوت والهدوء.

- [المستودع](https://github.com/zozopeak-dev/PyAV)
- [لقطة تجربة الصوت](stereo-mono-compatibility-review-trial.png) · [مصدر المثال](https://github.com/zozopeak-dev/PyAV/commit/7cd3d7503225522be31cd5064056461d898952b7)

### PySubs2

مكتبة لتعديل ملفات الترجمة. المثال المقارن يكشف فرق التوقيت عند تحويل SRT إلى ASS وإعادة تحميله، من دون تغيير الملف الأصلي.

- [المستودع](https://github.com/zozopeak-dev/pysubs2)
- [لقطة تجربة التوقيت](subtitle-timestamp-quantization-trial.png) · [مصدر المثال](https://github.com/zozopeak-dev/pysubs2/commit/274511ddc9a535cf9c7028ee2607a2c8625c973c)

### Frame Window Calculator

احسب مدة نطاق إطارات فيديو محليًا. يحسب إطار البداية ولا يحسب إطار النهاية، ويميّز بين الوقت الفعلي وعدّاد الإطارات. فرع التطوير يضيف تجربة Drop Frame.

- [المستودع](https://github.com/zozopeak-dev/frame-window-calculator)
- [لقطة تجربة Drop Frame](drop-frame-ranges-desktop.png)

### ZoZoPeak Devkit

أدوات بايثون لمراجعة ملفات HTML وتغذيات RSS أو Atom المحفوظة. المثال يفحص عنوان الصفحة والوصف وبيانات أخرى محليًا، ولا يفتح صفحات الإنترنت أو ينشرها.

- [المستودع](https://github.com/zozopeak-dev/zozopeak-devkit-public)
- [لقطة ناتج فحص ملف محلي](devkit-offline.png)

## تيليجرام

### Python Telegram Bot

مكتبة لإنشاء بوتات تيليجرام. مثال نصاب المراجعة يسجل موافقات بحسب الفئة والنسخة، باستخدام واجهة Bot API وهمية لا ترسل رسائل.

- [المستودع](https://github.com/zozopeak-dev/python-telegram-bot)
- [لقطة تجربة النصاب](review-quorum-desk-trial-1.png) · [مصدر المثال](https://github.com/zozopeak-dev/python-telegram-bot/commit/5cf03f8d9101fbd34a0476125deb74e2474275e6)

### Nana

مثال مساعد تيليجرام بالعربية على Cloudflare Workers، مخصص لمستخدم واحد. المعاينة من اختبارات محلية تحاكي تيليجرام وGemini؛ ليست بوتًا منشورًا.

- [المستودع](https://github.com/zozopeak-dev/nana-assistant-public)
- [لقطة الاختبارات المحلية](nana-offline.png)

## PawDealDesk

### PawDealDesk Calculator

حاسبة شحن وكوبونات تعمل محليًا في المتصفح. تستخدم قواعد مؤرشفة للشرح فقط؛ ليست عروضًا حالية ولا تبدأ عملية شراء.

- [المستودع](https://github.com/zozopeak-dev/pawdealdesk-calculator-demo)
- [لقطة الحاسبة](pawdealdesk-calculator-sample.png)

### PawDealDesk Site

صفحة ثابتة فيها قائمة تساعد على مراجعة طلبات الاشتراك في الشحن. يمكن فتح `index.html` محليًا؛ هذه عيّنة بلا تتبّع أو روابط شراء.

- [المستودع](https://github.com/zozopeak-dev/pawdealdesk-site-public)
- [لقطة الصفحة](pawdealdesk-site-sample.png)

