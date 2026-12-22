(() => {
  'use strict';
  const copy = {
    en: {edition:'Practice environment', kicker:'Interactive example // 01', heading:'Run the workflow.', intro:'Try four example agent workflows. Unblock steps, make review decisions, and download the run receipt.', collection:'01 / Library', library:'Workflow collection', privacy:'Synthetic data only. Runs stay in this tab. No agents, accounts, or external requests.', board:'02 / Run workspace', simulation:'Simulation', receipt:'03 / Audit', events:'Run receipt', receiptHelp:'Actions appear in the order you take them.', progress:'Completed steps', reset:'Reset run', export:'Download JSON receipt', empty:'No actions yet.', steps:'Steps', blocked:'Blocked', ready:'Ready', review:'In review', done:'Complete', rejected:'Changes requested', run:'Run sample step', submit:'Send to sample review', approve:'Approve sample', reject:'Request changes', revise:'Rework and resubmit', started:'Sample completed', submitted:'Sent to sample review', approved:'Sample approved', returned:'Changes requested', resubmitted:'Reworked and resubmitted', resetStatus:'Run reset.', downloadStatus:'Receipt downloaded.', waits:'Waiting for ', separator:', ', count:'steps', select:'Workflow selected.'},
    ar: {edition:'بيئة تجريبية', kicker:'مثال تفاعلي // ٠١', heading:'جرّب سير العمل.', intro:'جرّب أربع عمليات للوكلاء: نفّذ الخطوات، واتّخذ قرارات المراجعة، ونزّل سجلّ التنفيذ.', collection:'٠١ / المكتبة', library:'مجموعة سير العمل', privacy:'بيانات افتراضية فقط. تبقى التجربة في هذا التبويب، دون وكلاء فعليين أو حسابات أو طلبات خارجية.', board:'٠٢ / مساحة التنفيذ', simulation:'محاكاة', receipt:'٠٣ / التدقيق', events:'سجلّ التنفيذ', receiptHelp:'تظهر الإجراءات بترتيب تنفيذها.', progress:'الخطوات المكتملة', reset:'إعادة ضبط المسار', export:'تنزيل السجلّ بصيغة JSON', empty:'لا توجد إجراءات بعد.', steps:'الخطوات', blocked:'بانتظار خطوة', ready:'جاهزة', review:'قيد المراجعة', done:'مكتملة', rejected:'مطلوب تعديل', run:'نفّذ الخطوة التجريبية', submit:'أرسل للمراجعة التجريبية', approve:'وافق على العينة', reject:'اطلب تعديلاً', revise:'أعد العمل وأرسل', started:'اكتملت الخطوة التجريبية', submitted:'أُرسلت للمراجعة التجريبية', approved:'تمت الموافقة على العينة', returned:'طُلب تعديل', resubmitted:'عُدّلت وأُرسلت مجدداً', resetStatus:'أعيد ضبط المسار.', downloadStatus:'تم تنزيل السجلّ.', waits:'بانتظار ', separator:'، ', count:'خطوات', select:'تم اختيار سير العمل.'}
  };
  const workflows = [
    {id:'seo', name:['SEO publishing review','مراجعة نشر SEO'], desc:['Review a sample page brief and approve it before marking it ready.','راجع موجز صفحة افتراضية ووافق عليه قبل اعتبارها جاهزة.'], steps:[
      ['brief',[],false,['Read sample brief','اقرأ الموجز التجريبي'],['Sample brief: opening hours for a fictional museum.','الموجز التجريبي: مواعيد متحف افتراضي.']],
      ['snippet',['brief'],false,['Check the title and snippet','افحص العنوان والوصف'],['A concise title and description match the page intent.','العنوان والوصف يتوافقان مع هدف الصفحة.']],
      ['links',['brief'],false,['Check sample references','افحص المراجع التجريبية'],['Two fictional references are marked as checked.','تم فحص مرجعين افتراضيين.']],
      ['review',['snippet','links'],true,['Editor review','مراجعة المحرر'],['A sample editor can approve or ask for changes.','يمكن للمحرر التجريبي الموافقة أو طلب تعديل.']],
      ['handoff',['review'],false,['Mark handoff ready','حدّد أن التسليم جاهز'],['Produces a local handoff record. Nothing is published.','ينشئ سجلاً محلياً للتسليم دون أي نشر.']]]},
    {id:'telegram', name:['Telegram onboarding','تهيئة تيليجرام'], desc:['Take a fictional onboarding flow from task outline to practice sign-off.','جرّب مسار تهيئة افتراضي من تحديد المهام إلى الموافقة.'], steps:[
      ['outline',[],false,['Load a sample checklist','حمّل قائمة افتراضية'],['Three fictional training items are queued.','أضيفت ثلاثة عناصر تدريب افتراضية.']],
      ['practice',['outline'],false,['Record a practice run','سجّل تجربة تدريب'],['Marks the sample trainee practice as complete.','يُسجّل إكمال المتدرّب الافتراضي للتجربة.']],
      ['approval',['practice'],true,['Lead review','مراجعة المسؤول'],['Review the synthetic practice. No messages are sent.','راجع التدريب التجريبي دون إرسال أي رسائل.']],
      ['archive',['approval'],false,['Archive example results','أرشف النتائج التجريبية'],['Adds an event to this local run.','يضيف حدثاً إلى سجلّ هذه التجربة.']]]},
    {id:'data', name:['CSV quality review','مراجعة جودة CSV'], desc:['Check a fictional dataset before writing a local handoff record.','افحص مجموعة بيانات افتراضية قبل كتابة سجلّ تسليم محلي.'], steps:[
      ['sample',[],false,['Load synthetic rows','حمّل صفوفاً افتراضية'],['Uses a fixed fixture with ten rows.','تستخدم التجربة نموذجاً ثابتاً من عشرة صفوف.']],
      ['schema',['sample'],false,['Check column types','افحص أنواع الأعمدة'],['Marks the fictional headers and types as checked.','يُسجّل فحص الأسماء والأنواع الافتراضية للأعمدة.']],
      ['counts',['sample'],false,['Check row counts','افحص عدد الصفوف'],['The sample has ten input and ten output rows.','النموذج يسجّل عشرة صفوف للمدخلات والمخرجات.']],
      ['summary',['schema','counts'],true,['Review quality summary','راجع ملخص الجودة'],['Review the sample checks before handoff.','راجع الفحوص التجريبية قبل التسليم.']],
      ['record',['summary'],false,['Record local handoff','سجّل التسليم محلياً'],['The receipt is available in this browser.','السجل متاح في هذا المتصفّح.']]]},
    {id:'design', name:['Design QA','اختبار جودة التصميم'], desc:['Practice a handoff with sample layout and keyboard review steps.','جرّب تسليم تصميم بخطوات لفحص التخطيط ولوحة المفاتيح.'], steps:[
      ['fixture',[],false,['Load sample design case','حمّل حالة تصميم افتراضية'],['The fictional design is a settings page.','التصميم الافتراضي هو صفحة إعدادات.']],
      ['mobile',['fixture'],false,['Record mobile layout check','سجّل فحص الهاتف'],['Marks the sample phone layout as checked.','يُسجّل فحص التخطيط الافتراضي للهاتف.']],
      ['keyboard',['fixture'],false,['Record keyboard check','سجّل فحص لوحة المفاتيح'],['Marks sample tab order and focus as checked.','يُسجّل فحص ترتيب التنقل ومؤشّر التركيز.']],
      ['review',['mobile','keyboard'],true,['Reviewer decision','قرار المراجع'],['Approve the sample or exercise the rework loop.','وافق على العينة أو جرّب مسار طلب التعديل.']]]}
  ];
  const doc = document;
  const $ = id => doc.getElementById(id);
  const el = (tag, cls, text) => {const node=doc.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
  let lang='en', selected='seo';
  const runs = new Map(workflows.map(w=>[w.id,{states:new Map(),events:[]}]));
  const current = () => workflows.find(w=>w.id===selected);
  const tr = () => copy[lang];
  const local = pair => pair[lang==='en'?0:1];
  const status = (s, run) => run.states.get(s[0]) || (s[1].every(d=>run.states.get(d)==='done')?'ready':'blocked');
  function apply(id,action) {
    const flow=current(), step=flow.steps.find(s=>s[0]===id), r=runs.get(flow.id), state=status(step,r);
    const rules = step[2]?{ready:{submit:['review','submitted']},review:{approve:['done','approved'],reject:['rejected','returned']},rejected:{revise:['review','resubmitted']}}:{ready:{run:['done','started']}};
    const change=rules[state]?.[action];if(!change)return;
    const [next,event]=change;r.states.set(id,next);r.events.push({sequence:r.events.length+1,step:id,action:event,state:next});
    render();
    const row=$(`step-${id}`);(row.querySelector('button')||row).focus();
    $('status').textContent=`${local(step[3])}: ${tr()[event]}`;
  }
  function render() {
    const c=tr(), flow=current(), run=runs.get(selected);
    doc.documentElement.lang=lang;doc.documentElement.dir=lang==='ar'?'rtl':'ltr';
    $('language').lang=lang==='en'?'ar':'en';$('language').textContent=lang==='en'?'العربية':'English';
    const text={edition:'edition',kicker:'kicker',heading:'heading',intro:'intro','collection-label':'collection','library-title':'library',privacy:'privacy','board-label':'board',simulation:'simulation','receipt-label':'receipt','receipt-title':'events','receipt-help':'receiptHelp','progress-label':'progress',reset:'reset',export:'export'};
    for(const [id,key] of Object.entries(text))$(id).textContent=c[key];
    const buttons=workflows.map(w=>{const b=el('button');b.type='button';b.id=`template-${w.id}`;b.setAttribute('aria-pressed',String(w.id===selected));b.append(el('strong',null,local(w.name)),el('span',null,`${w.steps.length} ${c.count}`));b.onclick=()=>{selected=w.id;render();$(`template-${w.id}`).focus();$('status').textContent=c.select;};return b;});$('templates').replaceChildren(...buttons);
    $('workflow-title').textContent=local(flow.name);$('workflow-description').textContent=local(flow.desc);
    const done=flow.steps.filter(s=>status(s,run)==='done').length;
    $('run-progress').max=flow.steps.length;$('run-progress').value=done;$('progress-value').textContent=`${done} / ${flow.steps.length}`;
    $('steps').setAttribute('aria-label',c.steps);
    const items=flow.steps.map((s,i)=>{const [id,deps,isReview,label,desc]=s, state=status(s,run), row=el('li','step');row.id=`step-${id}`;row.tabIndex=-1;row.append(el('span','step-no',String(i+1).padStart(2,'0')));const body=el('div');const title=el('div','step-title');title.append(el('strong',null,local(label)),el('span',`state ${state}`,c[state]));body.append(title,el('p',null,local(desc)));if(state==='blocked'){const wait=deps.filter(d=>run.states.get(d)!=='done').map(d=>local(flow.steps.find(x=>x[0]===d)[3]));body.append(el('p','wait',c.waits+wait.join(c.separator)));}
      const labels=({ready:[isReview?'submit':'run'],review:['approve','reject'],rejected:['revise']})[state]||[];
      if(labels.length){const a=el('div','actions');for(const key of labels){const b=el('button',key==='approve'?'primary':null,c[key]);b.type='button';b.onclick=()=>apply(id,key);a.append(b);}body.append(a);}row.append(body);return row;});$('steps').replaceChildren(...items);
    $('events').replaceChildren(...(run.events.length?run.events.map(e=>{const entry=el('li');entry.append(el('b',null,`#${e.sequence} ${c[e.action]}`),el('br'),doc.createTextNode(local(flow.steps.find(s=>s[0]===e.step)[3])));return entry;}):[el('li',null,c.empty)]));
    $('reset').disabled=!run.events.length;$('export').disabled=!run.events.length;
  }
  $('language').onclick=()=>{lang=lang==='en'?'ar':'en';render();};
  $('reset').onclick=()=>{runs.set(selected,{states:new Map(),events:[]});render();$(`template-${selected}`).focus();$('status').textContent=tr().resetStatus;};
  $('export').onclick=()=>{const f=current(),r=runs.get(selected);const data={schema:'workflow-studio-v1',synthetic:true,workflow:f.id,complete:f.steps.every(s=>status(s,r)==='done'),steps:f.steps.map(s=>({id:s[0],state:status(s,r)})),events:r.events};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=el('a');a.href=url;a.download=`workflow-${f.id}-receipt.json`;doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent=tr().downloadStatus;};
  render();
})();
