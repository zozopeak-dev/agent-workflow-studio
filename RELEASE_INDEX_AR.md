# فهرس إصدارات فروع التطوير

[دليل معاينات حساب التطوير](REPO_CATALOG_AR.md) · [دليل المشاريع الأصلي](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md)

يتضمن الفهرس **70 فرع تطوير عامًا** في عشرة مستودعات، وإلى جانبه [Workflow Studio](https://zozopeak-dev.github.io/agent-workflow-studio/)، وهو مثال مباشر منفصل. تحقّقنا من روابط الفروع ورؤوسها وملفات التشغيل عند إعداد هذا الفهرس. هذا لا يعني أن جميع الاختبارات أُعيد تشغيلها ضمن المراجعة، ولا أن الفروع نُشرت كمواقع أو دُمجت في الفرع الافتراضي.

## اختيار الإصدار

1. افتح الفرع المدرج. عند النسخ استخدم `git clone --single-branch --branch اسم-الفرع عنوان-المستودع`، أو اختر الفرع وافتح قائمة Code لتنزيل ملف ZIP.
2. من داخل النسخة الدقيقة للفرع، اتبع متطلبات مجموعته أدناه. اسم ملف الدليل بجانب المثال حيث توفر.
3. أمثلة تيليجرام تُشغَّل محليًا بمحاكاة الطلبات، وأمثلة البيانات تُستخدم على عينات أو ملفات محفوظة. لا تحتاج معاملة حقيقية أو حسابًا حقيقيًا لتجربة المسار الموثق.

| المجموعة | الانتقال |
| --- | --- |
| تحسين الظهور في البحث | [Advertools](#advertools) |
| تيليجرام | [Python Telegram Bot](#python-telegram-bot) |
| صوت وفيديو وترجمة | [PyAV](#pyav) · [PySubs2](#pysubs2) · [Frame Window](#frame-window-calculator) |
| التصميم والواجهات | [الأزرار](#button-evolution) · [Chronicle](#design-chronicle) · [Signal](#design-signal-public) · [Three.js](#threejs) · [Code Loops](#zozo-code-loops) |

## advertools

**الحالة:** فرع عام، تجربة محلية لا تحاكي قرار الفهرسة. داخل نسخة الفرع استخدم `python -m pip install -e .` ثم ابدأ باختبار المثال. يصف ملف الدليل مدخلات الأداة، مثل لقطات HTML أو ملفات CSV المحفوظة.

- [feature/canonical-cluster-review](https://github.com/zozopeak-dev/advertools/tree/feature/canonical-cluster-review) · `52ca3d4` · الدليل `CANONICAL_CLUSTER_REVIEW.md`؛ المثال `canonical_cluster_review.py`؛ الاختبار `python -m unittest test_canonical_cluster_review`.
- [feature/hreflang-matrix](https://github.com/zozopeak-dev/advertools/tree/feature/hreflang-matrix) · `294ca64` · الدليل `HREFLANG_MATRIX.md`؛ المثال `hreflang_matrix.py`؛ الاختبار `python -m unittest hreflang_matrix_test`.
- [feature/hreflang-reciprocity-qa](https://github.com/zozopeak-dev/advertools/tree/feature/hreflang-reciprocity-qa) · `67a1f83` · الدليل `HREFLANG_RECIPROCITY_QA.md`؛ المثال `hreflang_reciprocity_qa.py`؛ الاختبار `python -m unittest test_hreflang_reciprocity_qa`.
- [feature/image-alt-coverage-delta](https://github.com/zozopeak-dev/advertools/tree/feature/image-alt-coverage-delta) · `49d77b9` · الدليل `IMAGE_ALT_COVERAGE_DELTA.md`؛ المثال `image_alt_coverage_delta.py`؛ الاختبار `python -m unittest test_image_alt_coverage_delta`.
- [feature/indexability-evidence-matrix](https://github.com/zozopeak-dev/advertools/tree/feature/indexability-evidence-matrix) · `602408d` · الدليل `INDEXABILITY_EVIDENCE_MATRIX.md`؛ المثال `indexability_evidence_matrix.py`؛ الاختبار `python -m unittest test_indexability_evidence_matrix`.
- [feature/internal-anchor-coverage](https://github.com/zozopeak-dev/advertools/tree/feature/internal-anchor-coverage) · `218c6a7` · الدليل `INTERNAL_ANCHOR_COVERAGE.md`؛ المثال `internal_anchor_coverage.py`؛ الاختبار `python -m unittest test_internal_anchor_coverage`.
- [feature/internal-link-attrition](https://github.com/zozopeak-dev/advertools/tree/feature/internal-link-attrition) · `eb68baa` · الدليل `INTERNAL_LINK_ATTRITION.md`؛ المثال `internal_link_attrition.py`؛ الاختبار `python -m unittest test_internal_link_attrition`.
- [feature/internal-link-planner](https://github.com/zozopeak-dev/advertools/tree/feature/internal-link-planner) · `4bb1c16` · الدليل `INTERNAL_LINK_PLANNER.md`؛ المثال `internal_link_planner.py`؛ الاختبار `python -m unittest internal_link_planner_test`.
- [feature/language-metadata-consistency](https://github.com/zozopeak-dev/advertools/tree/feature/language-metadata-consistency) · `7491a38` · الدليل `LANGUAGE_METADATA_CONSISTENCY.md`؛ المثال `language_metadata_consistency.py`؛ الاختبار `python -m unittest test_language_metadata_consistency`.
- [feature/on-page-metadata-drift](https://github.com/zozopeak-dev/advertools/tree/feature/on-page-metadata-drift) · `a09d6ae` · الدليل `ON_PAGE_METADATA_DRIFT.md`؛ المثال `on_page_metadata_drift.py`؛ الاختبار `python -m unittest test_on_page_metadata_drift`.
- [feature/pagination-coverage-qa](https://github.com/zozopeak-dev/advertools/tree/feature/pagination-coverage-qa) · `3623eae` · الدليل `PAGINATION_COVERAGE_QA.md`؛ المثال `pagination_coverage_qa.py`؛ الاختبار `python -m unittest test_pagination_coverage_qa`.
- [feature/redirect-loop-attribution](https://github.com/zozopeak-dev/advertools/tree/feature/redirect-loop-attribution) · `769948a` · الدليل `REDIRECT_LOOP_ATTRIBUTION.md`؛ المثال `redirect_loop_attribution.py`؛ الاختبار `python -m unittest test_redirect_loop_attribution`.
- [feature/redirect-migration-map](https://github.com/zozopeak-dev/advertools/tree/feature/redirect-migration-map) · `49084d5` · الدليل `REDIRECT_MIGRATION_MAP.md`؛ المثال `redirect_migration_map.py`؛ الاختبار `python -m unittest redirect_migration_map_test`.
- [feature/redirect-query-retention](https://github.com/zozopeak-dev/advertools/tree/feature/redirect-query-retention) · `5c3b775` · الدليل `REDIRECT_QUERY_RETENTION.md`؛ المثال `redirect_query_retention.py`؛ الاختبار `python -m unittest test_redirect_query_retention`.
- [feature/search-console-triage](https://github.com/zozopeak-dev/advertools/tree/feature/search-console-triage) · `920b908` · الدليل `SEARCH_CONSOLE_TRIAGE.md`؛ المثال `search_console_triage.py`؛ الاختبار `python -m unittest search_console_triage_test`.
- [feature/seo-release-audit](https://github.com/zozopeak-dev/advertools/tree/feature/seo-release-audit) · `fccae57` · الدليل `SEO_RELEASE_AUDIT.md`؛ المثال `seo_release_audit.py`؛ الاختبار `python -m unittest seo_release_audit_test`.
- [feature/sitemap-freshness-qa](https://github.com/zozopeak-dev/advertools/tree/feature/sitemap-freshness-qa) · `bc4c98c` · الدليل `SITEMAP_FRESHNESS_QA.md`؛ المثال `sitemap_freshness_qa.py`؛ الاختبار `python -m unittest test_sitemap_freshness_qa`.
- [feature/sitemap-inventory-reconciliation](https://github.com/zozopeak-dev/advertools/tree/feature/sitemap-inventory-reconciliation) · `6756c9d` · الدليل `SITEMAP_INVENTORY_RECONCILIATION.md`؛ المثال `sitemap_inventory_reconciliation.py`؛ الاختبار `python -m unittest test_sitemap_inventory_reconciliation`.
- [feature/snippet-source-conflicts](https://github.com/zozopeak-dev/advertools/tree/feature/snippet-source-conflicts) · `839041c` · الدليل `SNIPPET_SOURCE_CONFLICTS.md`؛ المثال `snippet_source_conflicts.py`؛ الاختبار `python -m unittest test_snippet_source_conflicts`.
- [feature/structured-data-coverage](https://github.com/zozopeak-dev/advertools/tree/feature/structured-data-coverage) · `1cc51ce` · الدليل `STRUCTURED_DATA_COVERAGE.md`؛ المثال `structured_data_coverage.py`؛ الاختبار `python -m unittest structured_data_coverage_test`.
- [feature/structured-data-coverage-delta](https://github.com/zozopeak-dev/advertools/tree/feature/structured-data-coverage-delta) · `3c8faad` · الدليل `STRUCTURED_DATA_COVERAGE_DELTA.md`؛ المثال `structured_data_coverage_delta.py`؛ الاختبار `python -m unittest test_structured_data_coverage_delta`.

## python-telegram-bot

**الحالة:** فرع عام، Bot API بمحاكاة محلية وليست بوتات مستضافة. داخل نسخة الفرع استخدم `python -m pip install -e .` ثم شغّل اختبار المثال باستخدام المعرّفات والبيانات التجريبية.

- [feature/asset-intake-desk](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/asset-intake-desk) · `a4ecd50` · الدليل `ASSET_INTAKE_DESK.md`؛ المثال `asset_intake_desk.py`؛ الاختبار `python -m unittest asset_intake_desk_test`.
- [feature/briefing-handoff-review](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/briefing-handoff-review) · `c8d4f03` · الدليل `BRIEFING_HANDOFF_REVIEW.md`؛ المثال `briefing_handoff_review.py`؛ الاختبار `python -m unittest test_briefing_handoff_review`.
- [feature/catalog-import-preview](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/catalog-import-preview) · `986ee20` · الدليل `CATALOG_IMPORT_PREVIEW.md`؛ المثال `catalog_import_preview.py`؛ الاختبار `python -m unittest test_catalog_import_preview`.
- [feature/daily-brief-desk](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/daily-brief-desk) · `5f3430c` · الدليل `DAILY_BRIEF_DESK.md`؛ المثال `daily_brief_desk.py`؛ الاختبار `python -m unittest daily_brief_desk_test`.
- [feature/editorial-inbox](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/editorial-inbox) · `95cf2fd` · الدليل `EDITORIAL_INBOX.md`؛ المثال `editorial_inbox.py`؛ الاختبار `python -m unittest editorial_inbox_test`.
- [feature/evidence-delivery-queue](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/evidence-delivery-queue) · `c0ecd1c` · الدليل `EVIDENCE_DELIVERY_QUEUE.md`؛ المثال `evidence_delivery_queue.py`؛ الاختبار `python -m unittest test_evidence_delivery_queue`.
- [feature/evidence-expiry-triage](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/evidence-expiry-triage) · `34cc428` · الدليل `EVIDENCE_EXPIRY_TRIAGE.md`؛ المثال `evidence_expiry_triage.py`؛ الاختبار `python -m unittest test_evidence_expiry_triage`.
- [feature/handoff-signoff](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/handoff-signoff) · `e72e792` · الدليل `HANDOFF_SIGNOFF.md`؛ المثال `handoff_signoff.py`؛ الاختبار `python -m unittest handoff_signoff_test`.
- [feature/intake-sla-report](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/intake-sla-report) · `479bf87` · الدليل `INTAKE_SLA_REPORT.md`؛ المثال `intake_sla_report.py`؛ الاختبار `python -m unittest test_intake_sla_report`.
- [feature/localization-feedback-triage](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/localization-feedback-triage) · `323a392` · الدليل `LOCALIZATION_FEEDBACK_TRIAGE.md`؛ المثال `localization_feedback_triage.py`؛ الاختبار `python -m unittest test_localization_feedback_triage`.
- [feature/localization-review-desk](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/localization-review-desk) · `a7489cf` · الدليل `LOCALIZATION_REVIEW_DESK.md`؛ المثال `localization_review_desk.py`؛ الاختبار `python -m unittest localization_review_desk_test`.
- [feature/localization-rollout-checklist](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/localization-rollout-checklist) · `d03d6d5` · الدليل `LOCALIZATION_ROLLOUT_CHECKLIST.md`؛ المثال `localization_rollout_checklist.py`؛ الاختبار `python -m unittest test_localization_rollout_checklist`.
- [feature/localized-release-review](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/localized-release-review) · `8bfef89` · الدليل `LOCALIZED_RELEASE_REVIEW.md`؛ المثال `localized_release_review.py`؛ الاختبار `python -m unittest test_localized_release_review`.
- [feature/private-triage-desk](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/private-triage-desk) · `24d159a` · الدليل `TRIAGE_DESK.md`؛ المثال `triage_desk.py`؛ الاختبار `python -m unittest triage_desk_test`.
- [feature/qa-retest-queue](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/qa-retest-queue) · `3c10146` · الدليل `QA_RETEST_QUEUE.md`؛ المثال `qa_retest_queue.py`؛ الاختبار `python -m unittest test_qa_retest_queue`.
- [feature/release-evidence-checklist](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/release-evidence-checklist) · `906ede4` · الدليل `RELEASE_EVIDENCE_CHECKLIST.md`؛ المثال `release_evidence_checklist.py`؛ الاختبار `python -m unittest test_release_evidence_checklist`.
- [feature/release-readiness-board](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/release-readiness-board) · `48bd9c9` · الدليل `RELEASE_READINESS_BOARD.md`؛ المثال `release_readiness_board.py`؛ الاختبار `python -m unittest test_release_readiness_board`.
- [feature/review-quorum-desk](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/review-quorum-desk) · `5cf03f8` · الدليل `REVIEW_QUORUM_DESK.md`؛ المثال `review_quorum_desk.py`؛ الاختبار `python -m unittest test_review_quorum_desk`.
- [feature/runbook-approval-queue](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/runbook-approval-queue) · `3fa7e97` · الدليل `RUNBOOK_APPROVAL_QUEUE.md`؛ المثال `runbook_approval_queue.py`؛ الاختبار `python -m unittest test_runbook_approval_queue`.
- [feature/shift-capacity-planner](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/shift-capacity-planner) · `41c45b6` · الدليل `SHIFT_CAPACITY_PLANNER.md`؛ المثال `shift_capacity_planner.py`؛ الاختبار `python -m unittest test_shift_capacity_planner`.
- [feature/shift-handoff-ledger](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/shift-handoff-ledger) · `33b0015` · الدليل `SHIFT_HANDOFF_LEDGER.md`؛ المثال `shift_handoff_ledger.py`؛ الاختبار `python -m unittest test_shift_handoff_ledger`.
- [feature/training-checklist-queue](https://github.com/zozopeak-dev/python-telegram-bot/tree/feature/training-checklist-queue) · `8fb5828` · الدليل `TRAINING_CHECKLIST_QUEUE.md`؛ المثال `training_checklist_queue.py`؛ الاختبار `python -m unittest test_training_checklist_queue`.

## pysubs2

**الحالة:** فرع عام، أمثلة معالجة ترجمة محليّة. استخدم Python 3.12 أو أحدث، وثبّت الحزمة من نسخة الفرع باستخدام `python -m pip install -e .`، ثم ابدأ بالاختبار المدرج.

- [feature/subtitle-continuity-checks](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-continuity-checks) · `53e0a6e` · الدليل `SUBTITLE_CONTINUITY_CHECKS.md`؛ المثال `subtitle_continuity_checks.py`؛ الاختبار `python -m unittest test_subtitle_continuity_checks`.
- [feature/subtitle-delivery-qa](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-delivery-qa) · `7e2acff` · الدليل `SUBTITLE_DELIVERY_QA.md`؛ المثال `subtitle_delivery_qa.py`؛ الاختبار `python -m unittest subtitle_delivery_qa_test`.
- [feature/subtitle-export-pack](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-export-pack) · `8ea4bc0` · الدليل `SUBTITLE_EXPORT_PACK.md`؛ المثال `subtitle_export_pack.py`؛ الاختبار `python -m unittest subtitle_export_pack_test`.
- [feature/subtitle-overlap-recovery](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-overlap-recovery) · `310016b` · الدليل `SUBTITLE_OVERLAP_RECOVERY.md`؛ المثال `subtitle_overlap_recovery.py`؛ الاختبار `python -m unittest test_subtitle_overlap_recovery`.
- [feature/subtitle-reading-load](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-reading-load) · `fde12e8` · الدليل `SUBTITLE_READING_LOAD.md`؛ المثال `subtitle_reading_load.py`؛ الاختبار `python -m unittest test_subtitle_reading_load`.
- [feature/subtitle-safe-area-review](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-safe-area-review) · `561fc59` · الدليل `SUBTITLE_SAFE_AREA.md`؛ المثال `subtitle_safe_area.py`؛ الاختبار `python -m unittest test_subtitle_safe_area`.
- [feature/subtitle-safe-retiming](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-safe-retiming) · `2455e06` · الدليل `SUBTITLE_SAFE_RETIME.md`؛ المثال `subtitle_safe_retime.py`؛ الاختبار `python -m unittest test_subtitle_safe_retime`.
- [feature/subtitle-shot-boundary](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-shot-boundary) · `5856185` · الدليل `SUBTITLE_SHOT_BOUNDARY.md`؛ المثال `subtitle_shot_boundary.py`؛ الاختبار `python -m unittest test_subtitle_shot_boundary`.
- [feature/subtitle-speaker-continuity](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-speaker-continuity) · `0da2c2a` · الدليل `SUBTITLE_SPEAKER_CONTINUITY.md`؛ المثال `subtitle_speaker_continuity.py`؛ الاختبار `python -m unittest test_subtitle_speaker_continuity`.
- [feature/subtitle-timestamp-quantization](https://github.com/zozopeak-dev/pysubs2/tree/feature/subtitle-timestamp-quantization) · `274511d` · الدليل `SUBTITLE_TIMESTAMP_QUANTIZATION.md`؛ المثال `subtitle_timestamp_quantization.py`؛ الاختبار `python -m unittest test_subtitle_timestamp_quantization`.

## PyAV

**الحالة:** فرع عام، أمثلة تعمل على ملفات محلية. ثبّت `av` و`numpy` في بيئة Python. انسخ ملف المثال وملف الاختبار المذكورين إلى مجلد خارج الشجرة غير المبنية، ثم نفّذ أمر الاختبار من ذلك المجلد حتى لا تحجب الشجرة حزمة PyAV المثبّتة.

- [feature/audio-channel-balance-qa](https://github.com/zozopeak-dev/PyAV/tree/feature/audio-channel-balance-qa) · `f45fdd5` · الدليل `AUDIO_CHANNEL_BALANCE_QA.md`؛ المثال `audio_channel_balance_qa.py`؛ الاختبار `python -m unittest test_audio_channel_balance_qa`.
- [feature/audio-dialogue-gap-comparison](https://github.com/zozopeak-dev/PyAV/tree/feature/audio-dialogue-gap-comparison) · `ce51217` · الدليل `AUDIO_DIALOGUE_GAP_COMPARISON.md`؛ المثال `audio_dialogue_gap_comparison.py`؛ الاختبار `python -m unittest test_audio_dialogue_gap_comparison`.
- [feature/audio-peak-headroom](https://github.com/zozopeak-dev/PyAV/tree/feature/audio-peak-headroom) · `b399326` · الدليل `AUDIO_PEAK_HEADROOM.md`؛ المثال `audio_peak_headroom.py`؛ الاختبار `python -m unittest test_audio_peak_headroom`.
- [feature/audio-silence-gap-map](https://github.com/zozopeak-dev/PyAV/tree/feature/audio-silence-gap-map) · `f6af467` · الدليل `AUDIO_SILENCE_GAP_MAP.md`؛ المثال `audio_silence_gap_map.py`؛ الاختبار `python -m unittest test_audio_silence_gap_map`.
- [feature/audio-track-handoff-qa](https://github.com/zozopeak-dev/PyAV/tree/feature/audio-track-handoff-qa) · `c9975b6` · الدليل `AUDIO_TRACK_HANDOFF_QA.md`؛ المثال `audio_track_handoff_qa.py`؛ الاختبار `python -m unittest audio_track_handoff_qa_test`.
- [feature/display-geometry-qa](https://github.com/zozopeak-dev/PyAV/tree/feature/display-geometry-qa) · `44a4dac` · الدليل `DISPLAY_GEOMETRY_QA.md`؛ المثال `display_geometry_qa.py`؛ الاختبار `python -m unittest test_display_geometry_qa`.
- [feature/edit-cut-list-qa](https://github.com/zozopeak-dev/PyAV/tree/feature/edit-cut-list-qa) · `07265da` · الدليل `EDIT_CUT_LIST_QA.md`؛ المثال `edit_cut_list_qa.py`؛ الاختبار `python -m unittest edit_cut_list_qa_test`.
- [feature/media-handoff-qa](https://github.com/zozopeak-dev/PyAV/tree/feature/media-handoff-qa) · `731b039` · الدليل `MEDIA_HANDOFF_QA.md`؛ المثال `media_handoff_qa.py`؛ الاختبار `python -m unittest media_handoff_qa_test`.
- [feature/multi-audio-start-sync](https://github.com/zozopeak-dev/PyAV/tree/feature/multi-audio-start-sync) · `eaf41f6` · الدليل `MULTI_AUDIO_START_SYNC.md`؛ المثال `multi_audio_start_sync.py`؛ الاختبار `python -m unittest test_multi_audio_start_sync`.
- [feature/stereo-mono-compatibility-review](https://github.com/zozopeak-dev/PyAV/tree/feature/stereo-mono-compatibility-review) · `7cd3d75` · الدليل `STEREO_MONO_COMPATIBILITY_REVIEW.md`؛ المثال `stereo_mono_compatibility_review.py`؛ الاختبار `python -m unittest test_stereo_mono_compatibility_review`.
- [feature/variable-frame-cadence](https://github.com/zozopeak-dev/PyAV/tree/feature/variable-frame-cadence) · `a246c63` · الدليل `VARIABLE_FRAME_CADENCE.md`؛ المثال `variable_frame_cadence.py`؛ الاختبار `python -m unittest test_variable_frame_cadence`.

## frame-window-calculator

**الحالة:** الفرع عام، والمعاينة تفاعلية محليًا. خادم ملفات محلي: `python -m http.server 8000 --bind 127.0.0.1`. افتح `/drop-frame.html`، أو شغّل `node --test drop-frame.test.cjs`.

- [feature/drop-frame-ranges](https://github.com/zozopeak-dev/frame-window-calculator/tree/feature/drop-frame-ranges) · `8a8089c`

## button-evolution

**الحالة:** مختبر التطوير على فرع عام ولا يعمل على Pages الأصلية. من جذر الفرع شغّل `python -m http.server 8000 --bind 127.0.0.1` وافتح `/interaction-lab.html` محليًا. لا تستخدم `file://` لأن المختبر يحمّل الملفات من HTTP.

- [feature/button-interaction-workbench](https://github.com/zozopeak-dev/button-evolution/tree/feature/button-interaction-workbench) · `30f7939`

## design-chronicle

**الحالة:** فرع عام ومعاينة محلية. اتبع `README.md` باستخدام `pnpm install --frozen-lockfile` ثم `pnpm dev`. افتح `/pricing` في اللوحة أو `/landing#pricing`. الأسعار في الحاسبة تجريبية.

- [feature/chronicle-seat-planner](https://github.com/zozopeak-dev/design-chronicle/tree/feature/chronicle-seat-planner) · `f54b718`

## design-signal-public

**الحالة:** فرع عام ومعاينة محلية. من جذر الفرع شغّل `python -m http.server 8000 --bind 127.0.0.1` وافتح `/` للهولندية أو `/en/` للإنجليزية. رابط Pages الأصلي ليس معاينة للفرع ولم يعمل باستمرار أثناء المراجعة. محتوى الهوية وروابط التواصل نصوص نموذجية، وليست وجهات شخصية مؤكدة.

- [feature/signal-project-explorer](https://github.com/zozopeak-dev/design-signal-public/tree/feature/signal-project-explorer) · `4f67327`

## three.js

**الحالة:** فرع عام ومعاينة محلية. شغّل `python -m http.server 8000 --bind 127.0.0.1` من الجذر وافتح `/3d-ui-starter.html`. لوحة الرسم تحتاج WebGL 2؛ عناصر التحكم تبقى قابلة للتجربة دونها. اقرأ `3D_UI_STARTER.md`.

- [feature/spatial-ui-starter](https://github.com/zozopeak-dev/three.js/tree/feature/spatial-ui-starter) · `107c8a8`

## zozo-code-loops

**الحالة:** فرع عام ومشهد حركة محلي. شغّل `python -m http.server 8000 --bind 127.0.0.1` من الجذر وافتح `/designs/21-lissajous-weave/`.

- [design/lissajous-weave-21](https://github.com/zozopeak-dev/zozo-code-loops/tree/design/lissajous-weave-21) · `eeaaee8`

