/**
 * قوالب البريد الإلكتروني
 * Email Templates Database
 */

const EMAIL_TEMPLATES = {
  meeting_request: {
    id: 'meeting_request',
    title: 'طلب اجتماع',
    titleEn: 'Meeting Request',
    icon: '📅',
    fields: [
      { id: 'recipient', label: 'اسم المستلم', placeholder: 'الأستاذ محمد', required: true },
      { id: 'manager', label: 'اسم المدير', placeholder: 'المدير التنفيذي', required: true },
      { id: 'topic', label: 'موضوع الاجتماع', placeholder: 'مناقشة استراتيجية Q4', required: true },
      { id: 'duration', label: 'المدة المقترحة', placeholder: 'ساعة', defaultValue: 'ساعة' },
      { id: 'goal', label: 'الهدف من الاجتماع', placeholder: 'الاتفاق على خطة الأهداف', required: true },
      { id: 'time1', label: 'الموعد المقترح ١', placeholder: 'الإثنين ٣ نوفمبر ١٠ صباحاً' },
      { id: 'time2', label: 'الموعد المقترح ٢', placeholder: 'الثلاثاء ٤ نوفمبر ٢ ظهراً' },
      { id: 'time3', label: 'الموعد المقترح ٣', placeholder: 'الأربعاء ٥ نوفمبر ١١ صباحاً' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة الأحمد', required: true },
      { id: 'position', label: 'منصبك', placeholder: 'مساعدة إدارية' }
    ],
    generate(data) {
      return {
        subject: `طلب اجتماع — ${data.topic}`,
        subjectEn: `Meeting Request — ${data.topic}`,
        body: `السلام عليكم ${data.recipient}،

أتمنى أن تجدك هذه الرسالة بخير.

أكتب إليك بالنيابة عن ${data.manager} لتنسيق اجتماع لمناقشة ${data.topic}. الاجتماع متوقّع أن يستغرق ${data.duration || 'ساعة'}، ويهدف إلى ${data.goal}.

هذه ثلاثة مواعيد مقترحة، يُرجى اختيار الأنسب لك:
${data.time1 ? `• ${data.time1}` : ''}
${data.time2 ? `• ${data.time2}` : ''}
${data.time3 ? `• ${data.time3}` : ''}

إذا لم تناسبك أي من هذه المواعيد، يسعدني تنسيق موعد آخر يلائمك.

شاكر/شاكرة تفضّلكم،
${data.sender}
${data.position || ''}`,
        bodyEn: `Dear ${data.recipient},

I hope this email finds you well.

I'm writing on behalf of ${data.manager} to coordinate a meeting to discuss ${data.topic}. The meeting is expected to take ${data.duration || 'one hour'} and aims to ${data.goal}.

Here are three proposed times — please select what works best:
${data.time1 ? `• ${data.time1}` : ''}
${data.time2 ? `• ${data.time2}` : ''}
${data.time3 ? `• ${data.time3}` : ''}

If none of these work, I'd be happy to coordinate an alternative time.

Best regards,
${data.sender}
${data.position || ''}`
      };
    }
  },
  
  meeting_followup: {
    id: 'meeting_followup',
    title: 'متابعة بعد اجتماع',
    titleEn: 'Post-Meeting Follow-up',
    icon: '📋',
    fields: [
      { id: 'topic', label: 'موضوع الاجتماع', placeholder: 'استراتيجية المبيعات', required: true },
      { id: 'date', label: 'تاريخ الاجتماع', placeholder: '٣ نوفمبر ٢٠٢٦', required: true },
      { id: 'decision1', label: 'القرار الأول', placeholder: 'اعتماد الميزانية الجديدة' },
      { id: 'decision2', label: 'القرار الثاني', placeholder: 'تأجيل اجتماع المراجعة' },
      { id: 'task1_owner', label: 'المهمة ١ — المسؤول', placeholder: 'محمد' },
      { id: 'task1_desc', label: 'المهمة ١ — الوصف', placeholder: 'إعداد التقرير الأولي' },
      { id: 'task1_date', label: 'المهمة ١ — الموعد', placeholder: '١٠ نوفمبر' },
      { id: 'task2_owner', label: 'المهمة ٢ — المسؤول', placeholder: 'فاطمة' },
      { id: 'task2_desc', label: 'المهمة ٢ — الوصف', placeholder: 'مراجعة العقود' },
      { id: 'task2_date', label: 'المهمة ٢ — الموعد', placeholder: '١٢ نوفمبر' },
      { id: 'next_meeting', label: 'الاجتماع التالي', placeholder: '١٧ نوفمبر ١٠ صباحاً' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة الأحمد', required: true }
    ],
    generate(data) {
      let tasksAr = '';
      let tasksEn = '';
      if (data.task1_owner && data.task1_desc) {
        tasksAr += `• ${data.task1_owner}: ${data.task1_desc} — موعد التسليم: ${data.task1_date || '___'}\n`;
        tasksEn += `• ${data.task1_owner}: ${data.task1_desc} — Due: ${data.task1_date || '___'}\n`;
      }
      if (data.task2_owner && data.task2_desc) {
        tasksAr += `• ${data.task2_owner}: ${data.task2_desc} — موعد التسليم: ${data.task2_date || '___'}\n`;
        tasksEn += `• ${data.task2_owner}: ${data.task2_desc} — Due: ${data.task2_date || '___'}\n`;
      }
      
      return {
        subject: `ملخص اجتماع ${data.topic} — ${data.date}`,
        subjectEn: `Meeting Summary: ${data.topic} — ${data.date}`,
        body: `شكراً لكم على وقتكم في اجتماع اليوم.

فيما يلي ملخص أهم النقاط والإجراءات المتفق عليها:

القرارات الرئيسية:
${data.decision1 ? `• ${data.decision1}` : ''}
${data.decision2 ? `• ${data.decision2}` : ''}

المهام والمسؤوليات:
${tasksAr}
${data.next_meeting ? `الاجتماع التالي: ${data.next_meeting}\n` : ''}
إذا كان هناك أي تعديل أو إضافة على هذا الملخص، يُرجى الرد قبل ٤٨ ساعة.

تحياتي،
${data.sender}`,
        bodyEn: `Thank you for your time in today's meeting.

Below is a summary of the key points and agreed actions:

Key Decisions:
${data.decision1 ? `• ${data.decision1}` : ''}
${data.decision2 ? `• ${data.decision2}` : ''}

Action Items:
${tasksEn}
${data.next_meeting ? `Next meeting: ${data.next_meeting}\n` : ''}
If there are any corrections or additions, please reply within 48 hours.

Best regards,
${data.sender}`
      };
    }
  },
  
  apology: {
    id: 'apology',
    title: 'اعتذار عن خطأ',
    titleEn: 'Apology for a Mistake',
    icon: '🙏',
    fields: [
      { id: 'recipient', label: 'اسم المستلم', placeholder: 'الأستاذ خالد', required: true },
      { id: 'mistake', label: 'وصف الخطأ', placeholder: 'تأخر إرسال التقرير الشهري', required: true },
      { id: 'what_happened', label: 'ما حدث (شرح موضوعي)', placeholder: 'حدث خلل تقني في النظام أدى لتأخر معالجة البيانات' },
      { id: 'impact', label: 'التأثير', placeholder: 'تأخر تسليم التقرير ٢٤ ساعة' },
      { id: 'corrective', label: 'الإجراء التصحيحي', placeholder: 'تم إعداد التقرير وإرساله مع تعويض الوقت المفقود' },
      { id: 'prevention', label: 'الوقاية المستقبلية', placeholder: 'تم إنشاء نسخة احتياطية يومية للنظام' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة الأحمد', required: true }
    ],
    generate(data) {
      return {
        subject: `اعتذار وتصحيح: ${data.mistake}`,
        subjectEn: `Apology and Correction: ${data.mistake}`,
        body: `السلام عليكم،

أكتب لأعتذر عن ${data.mistake}.

ما حدث: ${data.what_happened || '___'}
التأثير: ${data.impact || '___'}
الإجراء التصحيحي: ${data.corrective || '___'}
الوقاية المستقبلية: ${data.prevention || '___'}

أعتذر عن أي إزعاج تسبّب فيه هذا. تواصلوا معي مباشرة على [البريد/الرقم] إذا كان لديكم أي أسئلة.

تحياتي،
${data.sender}`,
        bodyEn: `Dear ${data.recipient || 'Sir/Madam'},

I'm writing to apologize for ${data.mistake}.

What happened: ${data.what_happened || '___'}
Impact: ${data.impact || '___'}
Corrective action: ${data.corrective || '___'}
Future prevention: ${data.prevention || '___'}

I apologize for any inconvenience caused. Please reach out directly at [email/phone] if you have any questions.

Regards,
${data.sender}`
      };
    }
  },
  
  decline: {
    id: 'decline',
    title: 'رفض دبلوماسي',
    titleEn: 'Diplomatic Decline',
    icon: '🚫',
    fields: [
      { id: 'recipient', label: 'اسم المرسِل', placeholder: 'الأستاذة نورا', required: true },
      { id: 'request_subject', label: 'موضوع الطلب الأصلي', placeholder: 'طلب رعاية المؤتمر', required: true },
      { id: 'positive', label: 'أمر إيجابي عن الطلب', placeholder: 'فكرة المؤتمر المتميزة' },
      { id: 'what_decline', label: 'ما الذي ترفضه', placeholder: 'تنفيذ الرعاية الذهبية' },
      { id: 'reason', label: 'السبب الموضوعي', placeholder: 'تجاوز الميزانية المتاحة لهذا الربع' },
      { id: 'alternative', label: 'البديل المقترح (اختياري)', placeholder: 'يمكننا مناقشة رعاية فضية أو الانتظار للربع القادم' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة الأحمد', required: true }
    ],
    generate(data) {
      return {
        subject: `رد على: ${data.request_subject}`,
        subjectEn: `Re: ${data.request_subject}`,
        body: `${data.recipient}، شكراً جزيلاً على تواصلك.

أقدّر تماماً ${data.positive || data.request_subject}. لكن للأسف، لن نتمكّن من ${data.what_decline} في الوقت الحالي بسبب ${data.reason}.

${data.alternative ? data.alternative : 'أتمنى أن أتمكّن من المساعدة في موضوع آخر مستقبلاً.'}

تحياتي،
${data.sender}`,
        bodyEn: `Dear ${data.recipient},

Thank you very much for reaching out.

I genuinely appreciate ${data.positive || data.request_subject}. Unfortunately, we won't be able to ${data.what_decline} at this time due to ${data.reason}.

${data.alternative ? data.alternative : 'I hope to be of help on something else in the future.'}

Best regards,
${data.sender}`
      };
    }
  },
  
  reminder: {
    id: 'reminder',
    title: 'تذكير لطيف بمهمة',
    titleEn: 'Polite Task Reminder',
    icon: '⏰',
    fields: [
      { id: 'recipient', label: 'اسم المستلم', placeholder: 'محمد', required: true },
      { id: 'task_name', label: 'اسم المهمة', placeholder: 'مراجعة العرض التقديمي', required: true },
      { id: 'original_date', label: 'الموعد الأصلي', placeholder: '٢٨ أكتوبر', required: true },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة', required: true }
    ],
    generate(data) {
      return {
        subject: `متابعة لطيفة: ${data.task_name}`,
        subjectEn: `Friendly Follow-up: ${data.task_name}`,
        body: `أهلاً ${data.recipient}،

أتمنى أن يكون كل شيء على ما يرام.

أكتب لأتابع ${data.task_name} التي كانت مقررة لـ ${data.original_date}. أدرك تماماً أن الجدول قد يكون مزدحماً، لكني أحتاج معرفة:

• هل ما زال الموعد التالي ممكناً؟
• هل هناك أي عائق يمكنني المساعدة في حلّه؟
• هل تحتاج موارد أو معلومات إضافية لإكمالها؟

شاكر/شاكرة لتعاونك،
${data.sender}`,
        bodyEn: `Hi ${data.recipient},

I hope everything is going well.

I'm writing to follow up on ${data.task_name} which was scheduled for ${data.original_date}. I completely understand the schedule may be busy, but I need to know:

• Is the next deadline still feasible?
• Is there any obstacle I can help resolve?
• Do you need any additional resources or information?

Thanks for your cooperation,
${data.sender}`
      };
    }
  },
  
  thank_you: {
    id: 'thank_you',
    title: 'شكر رسمي',
    titleEn: 'Formal Thank You',
    icon: '💐',
    fields: [
      { id: 'recipient', label: 'اسم المستلم', placeholder: 'الأستاذ أحمد', required: true },
      { id: 'action', label: 'الإجراء/الجهد المحدد', placeholder: 'دعمك للمشروع الجديد', required: true },
      { id: 'specific', label: 'شيء محدد لاحظته', placeholder: 'الوقت الإضافي الذي قضيته في المراجعة' },
      { id: 'impact', label: 'الأثر الإيجابي', placeholder: 'تسليم المشروع قبل الموعد بأسبوع' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة', required: true }
    ],
    generate(data) {
      return {
        subject: `شكر وتقدير: ${data.action}`,
        subjectEn: `Thank You: ${data.action}`,
        body: `${data.recipient}،

أكتب لأشكرك بصدق على ${data.action}. ${data.specific ? `تقديرك للمشروع و${data.specific} لم يمر دون أن نلاحظه.` : ''}

${data.impact ? `بفضل مساهمتك، تمكّنّا من ${data.impact}.` : ''}

نتطلع للتعاون معك في المشاريع القادمة.

تحياتي،
${data.sender}`,
        bodyEn: `Dear ${data.recipient},

I'm writing to sincerely thank you for ${data.action}. ${data.specific ? `Your dedication to the project and ${data.specific} did not go unnoticed.` : ''}

${data.impact ? `Thanks to your contribution, we were able to ${data.impact}.` : ''}

We look forward to collaborating with you on future projects.

Best regards,
${data.sender}`
      };
    }
  },
  
  out_of_office: {
    id: 'out_of_office',
    title: 'إعلان غياب المدير',
    titleEn: 'Manager Out of Office',
    icon: '✈️',
    fields: [
      { id: 'manager', label: 'اسم المدير', placeholder: 'الدكتور خالد', required: true },
      { id: 'from_date', label: 'من تاريخ', placeholder: '٢ نوفمبر', required: true },
      { id: 'to_date', label: 'إلى تاريخ', placeholder: '٧ نوفمبر', required: true },
      { id: 'backup_name', label: 'اسم البديل للأمور العاجلة', placeholder: 'الأستاذ سليم' },
      { id: 'backup_contact', label: 'تواصل البديل', placeholder: 'salim@company.com' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة', required: true },
      { id: 'sender_contact', label: 'تواصلك', placeholder: 'sara@company.com' }
    ],
    generate(data) {
      return {
        subject: `غياب ${data.manager} — من ${data.from_date} إلى ${data.to_date}`,
        subjectEn: `${data.manager} Out of Office — ${data.from_date} to ${data.to_date}`,
        body: `السادة الكرام،

نوّد إعلامكم بأن ${data.manager} سيكون خارج المكتب في الفترة من ${data.from_date} إلى ${data.to_date}.

خلال هذه الفترة:
• للأمور العاجلة: يُرجى التواصل مع ${data.backup_name || '[اسم البديل]'} على ${data.backup_contact || '[البريد/الرقم]'}
• للأمور الإدارية: أنا متاحة للمساعدة على ${data.sender_contact || '[بريدي]'}
• للأمور الاستراتيجية: ستُؤجَّل حتى عودة ${data.manager}

سيرد ${data.manager} على البريد المتراكم بعد عودته.

شكراً لتفهّمكم،
${data.sender}`,
        bodyEn: `Dear All,

We would like to inform you that ${data.manager} will be out of the office from ${data.from_date} to ${data.to_date}.

During this period:
• For urgent matters: Please contact ${data.backup_name || '[backup name]'} at ${data.backup_contact || '[email/phone]'}
• For administrative matters: I am available at ${data.sender_contact || '[my email]'}
• For strategic matters: These will be deferred until ${data.manager}'s return

${data.manager} will respond to accumulated emails upon return.

Thank you for your understanding,
${data.sender}`
      };
    }
  },
  
  clarification: {
    id: 'clarification',
    title: 'طلب توضيح من المدير',
    titleEn: 'Asking Manager for Clarification',
    icon: '❓',
    fields: [
      { id: 'manager', label: 'اسم المدير', placeholder: 'الأستاذ سامي', required: true },
      { id: 'task', label: 'اسم المهمة', placeholder: 'إعداد عرض المؤتمر', required: true },
      { id: 'q1', label: 'السؤال الأول', placeholder: 'هل العرض يكون باللغة العربية أم الإنجليزية؟' },
      { id: 'q2', label: 'السؤال الثاني', placeholder: 'مدة العرض المتوقعة؟' },
      { id: 'q3', label: 'السؤال الثالث (الموعد النهائي)', placeholder: 'الخميس ١٠ صباحاً' },
      { id: 'sender', label: 'اسمك', placeholder: 'سارة', required: true }
    ],
    generate(data) {
      return {
        subject: `توضيح سريع: ${data.task}`,
        subjectEn: `Quick Clarification: ${data.task}`,
        body: `${data.manager}،

قبل أن أبدأ في ${data.task}، أحتاج توضيحك على نقاط لضمان أن النتيجة تطابق توقّعك:

١. ${data.q1 || '[السؤال الأول]'}
٢. ${data.q2 || '[السؤال الثاني]'}
٣. الموعد النهائي للتسليم: ${data.q3 || '[اقترح موعداً]'}

يكفي رد سريع بالخيارات المختارة. شكراً لوقتك.

${data.sender}`,
        bodyEn: `${data.manager},

Before I start ${data.task}, I need your clarification on a few points to ensure the result matches your expectations:

1. ${data.q1 || '[Question 1]'}
2. ${data.q2 || '[Question 2]'}
3. Final delivery deadline: ${data.q3 || '[Suggest deadline]'}

A quick reply with your choices is enough. Thank you for your time.

${data.sender}`
      };
    }
  }
};
