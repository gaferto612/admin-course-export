/**
 * مكتبة الـ AI Prompts
 * 20+ Prompt احترافي للمساعد الإداري
 */

const AI_PROMPTS = [
  {
    id: 1,
    category: 'email',
    title: 'تلخيص بريد طويل في 3 نقاط',
    titleEn: 'Summarize a long email in 3 points',
    description: 'حوّل البريد الطويل إلى ملخص واضح يبرز الطلب الأساسي، الموعد، والإجراء المطلوب.',
    icon: '📧',
    prompt: `لخّص لي البريد التالي في:
1. الطلب الأساسي (سطر واحد)
2. الموعد النهائي (إن وُجد)
3. الإجراء المطلوب مني

[الصق البريد هنا]`,
    promptEn: `Summarize the following email into:
1. Core request (one line)
2. Deadline (if any)
3. Action required from me

[Paste the email here]`
  },
  {
    id: 2,
    category: 'email',
    title: 'صياغة رد سريع على بريد',
    titleEn: 'Draft a quick email response',
    description: 'احصل على رد احترافي بنبرة محددة (دبلوماسية، حازمة، ودودة).',
    icon: '✉️',
    prompt: `صُغ لي ردّاً مهنياً على هذا البريد.
- النبرة: [دبلوماسية / حازمة / ودودة]
- الإجراء الذي أريده: [وافق / ارفض دبلوماسياً / اطلب وقتاً]
- الطول: ٣-٤ أسطر فقط

[الصق البريد]`,
    promptEn: `Draft a professional response to this email.
- Tone: [diplomatic / firm / friendly]
- Action I want: [agree / decline diplomatically / request more time]
- Length: 3-4 lines only

[Paste the email]`
  },
  {
    id: 3,
    category: 'meetings',
    title: 'تحويل ملاحظات اجتماع إلى محضر',
    titleEn: 'Convert meeting notes to formal minutes',
    description: 'حوّل ملاحظاتك السريعة إلى محضر اجتماع رسمي ومنظم.',
    icon: '📋',
    prompt: `هذه ملاحظاتي السريعة من اجتماع. حوّلها إلى محضر اجتماع رسمي يحتوي:
1. الحاضرون
2. القرارات الرئيسية
3. المهام المسندة (مع المسؤول والموعد)
4. النقاط المعلّقة

ملاحظاتي:
[الصق الملاحظات]`,
    promptEn: `These are my quick notes from a meeting. Convert them to formal meeting minutes containing:
1. Attendees
2. Key decisions
3. Action items (with owner and deadline)
4. Pending points

My notes:
[Paste notes]`
  },
  {
    id: 4,
    category: 'meetings',
    title: 'توليد جدول أعمال لاجتماع',
    titleEn: 'Generate a meeting agenda',
    description: 'أنشئ جدول أعمال احترافي مرتب بالأوقات.',
    icon: '📅',
    prompt: `أحتاج جدول أعمال لاجتماع بعنوان: [الموضوع]
المدة: [٦٠ دقيقة]
الحاضرون: [عددهم وأدوارهم]
الهدف الرئيسي: [الهدف]

اقترح ٥-٦ بنود مرتّبة منطقياً مع وقت لكل بند.`,
    promptEn: `I need an agenda for a meeting titled: [Topic]
Duration: [60 minutes]
Attendees: [number and roles]
Main goal: [goal]

Suggest 5-6 logically ordered items with time for each.`
  },
  {
    id: 5,
    category: 'translation',
    title: 'ترجمة احترافية ثنائية',
    titleEn: 'Professional bilingual translation',
    description: 'ترجمة دقيقة تحافظ على المصطلحات التجارية والقانونية.',
    icon: '🌐',
    prompt: `ترجم النص التالي من الإنجليزية إلى العربية الرسمية،
مع الحفاظ على المصطلحات التجارية والقانونية:

[النص]

أعطني الترجمة + قائمة بأي مصطلحات يجب التحقق منها.`,
    promptEn: `Translate the following text from Arabic to formal English,
preserving business and legal terminology:

[Text]

Give me the translation + a list of any terms that should be verified.`
  },
  {
    id: 6,
    category: 'planning',
    title: 'إنشاء قائمة مرجعية لمهمة',
    titleEn: 'Create a checklist for a task',
    description: 'احصل على قائمة مرجعية شاملة بمراحل زمنية.',
    icon: '✅',
    prompt: `أحتاج قائمة مرجعية شاملة لـ: [اسم المهمة، مثلاً: تنظيم رحلة عمل دولية للمدير]

قسّم القائمة على مراحل زمنية:
- قبل ٣٠ يوماً
- قبل ١٤ يوماً
- قبل ٧ أيام
- يوم السفر
- بعد العودة`,
    promptEn: `I need a comprehensive checklist for: [task name, e.g., organizing international business trip for manager]

Divide the list into time phases:
- 30 days before
- 14 days before
- 7 days before
- Day of travel
- After return`
  },
  {
    id: 7,
    category: 'documents',
    title: 'تحليل عقد أو وثيقة',
    titleEn: 'Analyze a contract or document',
    description: 'استخرج النقاط الرئيسية من العقود والوثائق الطويلة.',
    icon: '📄',
    prompt: `أنا مساعد إداري وعندي عقد طويل. اقرأه واستخرج:
1. الأطراف
2. المدة
3. الالتزامات الرئيسية لكل طرف
4. شروط الإنهاء
5. أي بنود تستحق الانتباه (غرامات، حصرية، إلخ)
6. التواريخ المهمة (مواعيد التجديد، التسليم)

[الصق نص العقد]`,
    promptEn: `I'm an administrative assistant with a long contract. Read it and extract:
1. Parties
2. Duration
3. Main obligations of each party
4. Termination conditions
5. Any clauses worth attention (penalties, exclusivity, etc.)
6. Important dates (renewal, delivery)

[Paste contract text]`
  },
  {
    id: 8,
    category: 'hr',
    title: 'كتابة وصف وظيفي',
    titleEn: 'Write a job description',
    description: 'أنشئ وصفاً وظيفياً جاذباً ومحترفاً للتوظيف.',
    icon: '💼',
    prompt: `نريد توظيف [مساعد إداري ثاني/سكرتير تنفيذي/منسق].
المهام الرئيسية: [اذكرها]
المؤهلات المطلوبة: [اذكرها]
الراتب التقريبي: [الفئة]

اكتب وصفاً وظيفياً جاذباً ومحترفاً.`,
    promptEn: `We want to hire [Junior Admin / Executive Secretary / Coordinator].
Main duties: [list them]
Required qualifications: [list them]
Approximate salary: [range]

Write an attractive, professional job description.`
  },
  {
    id: 9,
    category: 'communication',
    title: 'تحضير ردود لمكالمة صعبة',
    titleEn: 'Prepare for a difficult call',
    description: 'احصل على سيناريوهات وردود لمكالمة محتملة الصعوبة.',
    icon: '☎️',
    prompt: `لدي مكالمة صعبة مع [شخص] حول [موضوع].
الموقف: [اشرح]
ما أريد تحقيقه: [الهدف]
المخاوف الممكنة من الطرف الآخر: [اذكرها]

أعطني:
1. كيف أبدأ المكالمة
2. ٣ ردود محتملة من الطرف الآخر وكيف أتعامل معها
3. كيف أُنهي المكالمة بشكل إيجابي`,
    promptEn: `I have a difficult call with [person] about [topic].
Situation: [explain]
What I want to achieve: [goal]
Potential concerns from the other party: [list]

Give me:
1. How to start the call
2. 3 possible responses and how to handle them
3. How to end the call positively`
  },
  {
    id: 10,
    category: 'documents',
    title: 'إنشاء عرض تقديمي سريع',
    titleEn: 'Create a quick presentation outline',
    description: 'هيكل عرض تقديمي PowerPoint جاهز للملء.',
    icon: '🎯',
    prompt: `أحتاج هيكل عرض تقديمي (PowerPoint) عن: [الموضوع]
الجمهور: [المدير، الفريق، عملاء خارجيون]
المدة: [١٠ – ٢٠ دقيقة]
الهدف: [إقناع/إعلام/طلب موافقة]

اقترح ٨-١٠ شرائح مع عنوان كل شريحة وأهم نقاط محتواها.`,
    promptEn: `I need a PowerPoint presentation outline about: [topic]
Audience: [manager, team, external clients]
Duration: [10-20 minutes]
Goal: [persuade/inform/request approval]

Suggest 8-10 slides with title and key bullet points for each.`
  },
  {
    id: 11,
    category: 'communication',
    title: 'إعادة صياغة بأسلوب مختلف',
    titleEn: 'Rewrite in a different tone',
    description: 'حوّل النص إلى نبرة مختلفة دون فقد المعنى.',
    icon: '✏️',
    prompt: `هذا النص الحالي: [الصقه]
اللهجة الحالية: [رسمية جداً/ودودة/جافة]
أريد تحويله إلى: [أكثر دفئاً/أقصر/أكثر حزماً]
احتفظ بالمعنى الأساسي.`,
    promptEn: `Current text: [paste]
Current tone: [too formal / friendly / dry]
Convert to: [warmer / shorter / firmer]
Keep the core meaning.`
  },
  {
    id: 12,
    category: 'planning',
    title: 'مساعدة في صياغة قرار صعب',
    titleEn: 'Help frame a difficult decision',
    description: 'تحليل الخيارات وتوصية بناءً على معايير واضحة.',
    icon: '⚖️',
    prompt: `عليّ اتخاذ قرار بين خيارين:
الخيار أ: [الوصف]
الخيار ب: [الوصف]

السياق: [الخلفية]
الموارد المتاحة: [الوقت، الميزانية، الفريق]

ساعدني في:
1. تحليل إيجابيات وسلبيات كل خيار
2. ما الأسئلة التي يجب أن أسألها قبل القرار
3. توصية مع التبرير`,
    promptEn: `I need to decide between two options:
Option A: [description]
Option B: [description]

Context: [background]
Available resources: [time, budget, team]

Help me with:
1. Pros/cons analysis of each option
2. Questions I should ask before deciding
3. Recommendation with reasoning`
  },
  {
    id: 13,
    category: 'communication',
    title: 'كتابة نص لكلمة افتتاحية',
    titleEn: 'Write an opening speech',
    description: 'مسوّدة كلمة احترافية للمناسبات.',
    icon: '🎤',
    prompt: `المدير سيلقي كلمة افتتاحية في:
المناسبة: [الوصف]
المدة: [٥ – ١٠ دقائق]
الحضور: [التوصيف]
الهدف: [إلهام/إعلام/شكر]

اكتب مسوّدة كلمة:
- مقدمة جذابة
- ٣ نقاط رئيسية
- خاتمة قوية
- بنبرة [طبيعية/رسمية]`,
    promptEn: `The manager will give an opening speech at:
Occasion: [description]
Duration: [5-10 minutes]
Audience: [description]
Goal: [inspire/inform/thank]

Write a draft speech:
- Engaging introduction
- 3 main points
- Strong conclusion
- Tone: [natural/formal]`
  },
  {
    id: 14,
    category: 'meetings',
    title: 'تلخيص اجتماع طويل',
    titleEn: 'Summarize a long meeting',
    description: 'استخرج كل المهام والقرارات من تفريغ نصي طويل.',
    icon: '📝',
    prompt: `هذا تفريغ نصي لاجتماع مدته ٩٠ دقيقة. أعطني:
1. ملخص في ٣ فقرات
2. القرارات المتّخذة
3. المهام (مع المسؤول)
4. ٥ اقتباسات مهمة (مع اسم القائل)
5. أي خلافات لم تُحَل

[النص]`,
    promptEn: `This is a transcript of a 90-minute meeting. Give me:
1. Summary in 3 paragraphs
2. Decisions made
3. Action items (with owner)
4. 5 important quotes (with speaker name)
5. Any unresolved disagreements

[Text]`
  },
  {
    id: 15,
    category: 'planning',
    title: 'مقارنة بين خيارات',
    titleEn: 'Compare between options',
    description: 'جدول مقارنة شامل بين منتجات أو خدمات.',
    icon: '📊',
    prompt: `أحتاج مقارنة بين [٣ منتجات/خدمات/عروض] لقرار شراء.

[تفاصيل كل خيار]

أنشئ جدول مقارنة شاملاً مع:
- المعايير الأساسية للمقارنة
- نقاط القوة والضعف
- توصية بناءً على [الميزانية/الجودة/السرعة]`,
    promptEn: `I need a comparison between [3 products/services/offers] for a purchase decision.

[Details of each option]

Create a comprehensive comparison table with:
- Key comparison criteria
- Strengths and weaknesses
- Recommendation based on [budget/quality/speed]`
  },
  {
    id: 16,
    category: 'hr',
    title: 'إنشاء استبيان',
    titleEn: 'Create a survey',
    description: 'استبيان منظم بأسئلة متنوعة (مفتوحة ومغلقة).',
    icon: '📋',
    prompt: `أنشئ استبيان من ١٠ أسئلة عن: [الموضوع]
الجمهور: [الموظفون/العملاء/الزوار]
الهدف: [قياس رضا/فهم احتياجات/إلخ]

اجعل الأسئلة:
- ٧٠٪ مغلقة (Likert scale, multiple choice)
- ٣٠٪ مفتوحة
- مرتّبة منطقياً من العام للخاص`,
    promptEn: `Create a 10-question survey about: [topic]
Audience: [employees/clients/visitors]
Goal: [measure satisfaction/understand needs/etc.]

Questions should be:
- 70% closed (Likert scale, multiple choice)
- 30% open-ended
- Logically ordered from general to specific`
  },
  {
    id: 17,
    category: 'email',
    title: 'متابعة عميل غير مستجيب',
    titleEn: 'Follow up with unresponsive client',
    description: 'ثلاث نسخ من بريد متابعة بمستويات حزم مختلفة.',
    icon: '📩',
    prompt: `أرسلت بريداً للعميل [اسم] منذ [أسبوعين] حول [الموضوع] ولم يردّ.
الهدف: [تحريك القضية بدون إزعاج]
العلاقة: [طويلة/جديدة]

اكتب لي ٣ نسخ من بريد متابعة:
1. لطيف جداً
2. متوسط الحزم
3. حازم لكن مهني

أيها أفضل ولماذا؟`,
    promptEn: `I emailed client [name] [2 weeks ago] about [topic] and got no response.
Goal: [move the issue forward without annoying them]
Relationship: [long/new]

Write 3 versions of follow-up email:
1. Very gentle
2. Moderately firm
3. Firm but professional

Which is best and why?`
  },
  {
    id: 18,
    category: 'documents',
    title: 'كتابة سياسة داخلية',
    titleEn: 'Write an internal policy',
    description: 'مسوّدة سياسة بهيكل احترافي كامل.',
    icon: '📜',
    prompt: `المدير طلب سياسة داخلية عن: [الموضوع، مثلاً: العمل من المنزل]
الشركة: [التوصيف]
عدد الموظفين: [العدد]
المخاوف الرئيسية: [اذكرها]

اكتب مسوّدة سياسة تحتوي:
- الهدف من السياسة
- النطاق (لمن تنطبق)
- القواعد التفصيلية
- الاستثناءات
- العواقب عند المخالفة
- تاريخ السريان`,
    promptEn: `Manager requested an internal policy about: [topic, e.g., remote work]
Company: [description]
Employee count: [number]
Main concerns: [list]

Write a policy draft containing:
- Policy purpose
- Scope (who it applies to)
- Detailed rules
- Exceptions
- Consequences of violations
- Effective date`
  },
  {
    id: 19,
    category: 'hr',
    title: 'تحضير أسئلة لمقابلة عمل',
    titleEn: 'Prepare interview questions',
    description: 'أسئلة مقابلة متنوعة (فنية، سلوكية، ظرفية).',
    icon: '🎙️',
    prompt: `نُجري مقابلة عمل لـ [الوظيفة].
المهارات المطلوبة: [اذكرها]
نوع الشخصية المرغوبة: [الوصف]

أعطني ١٥ سؤالاً مقسّمة إلى:
- ٥ أسئلة فنية
- ٥ أسئلة سلوكية
- ٥ أسئلة ظرفية
مع توضيح ماذا نبحث عنه في الإجابة لكل سؤال.`,
    promptEn: `We're interviewing for [position].
Required skills: [list]
Desired personality: [description]

Give me 15 questions divided into:
- 5 technical questions
- 5 behavioral questions
- 5 situational questions
With what we're looking for in each answer.`
  },
  {
    id: 20,
    category: 'planning',
    title: 'كتابة خطة طوارئ',
    titleEn: 'Write a contingency plan',
    description: 'خطة بديلة منظمة للحالات غير المتوقعة.',
    icon: '🚨',
    prompt: `أحتاج خطة طوارئ لـ: [الموقف، مثلاً: غياب المدير المفاجئ ٣ أيام]
الموارد المتاحة: [اذكرها]
الأولويات الجارية: [اذكرها]

أنشئ خطة من ٥ خطوات:
1. الإجراءات الفورية
2. التواصل مع الفريق
3. ما يُؤجَّل وما يستمر
4. الصلاحيات المطلوبة
5. التقرير عند العودة`,
    promptEn: `I need a contingency plan for: [situation, e.g., manager's sudden 3-day absence]
Available resources: [list]
Current priorities: [list]

Create a 5-step plan:
1. Immediate actions
2. Communication with team
3. What to defer vs continue
4. Required authorities
5. Report upon return`
  },
  {
    id: 21,
    category: 'planning',
    title: 'تحضير الاجتماع الصباحي مع المدير',
    titleEn: 'Prepare morning meeting with manager',
    description: 'تحديد ما يحتاج المدير معرفته كل صباح.',
    icon: '🌅',
    prompt: `أنا مساعد إداري لمدير تنفيذي. هذه هي مهامي ومواعيدي اليوم:
[الصق هنا]

ساعدني في:
1. تحديد المهمة الأكثر أهمية اليوم (واحدة فقط)
2. اقتراح ترتيب زمني لباقي المهام يأخذ بعين الاعتبار مستويات الطاقة العقلية
3. تنبيهي لأي تعارض في المواعيد أو مخاطر محتملة
4. اقتراح ٣ أسئلة يجب أن أسألها لمديري قبل بدء اليوم

اجعل الرد مختصراً وقابلاً للتنفيذ.`,
    promptEn: `I'm an admin assistant for a senior executive. Here are my tasks and meetings today:
[paste here]

Help me:
1. Identify THE single most important task today (only one)
2. Suggest chronological order considering mental energy levels
3. Alert me to scheduling conflicts or risks
4. Suggest 3 questions to ask manager before the day starts

Keep response concise and actionable.`
  },
  {
    id: 22,
    category: 'documents',
    title: 'كتابة صيغة Excel معقدة',
    titleEn: 'Write a complex Excel formula',
    description: 'احصل على صيغة Excel جاهزة مع شرح.',
    icon: '📊',
    prompt: `في Excel، عندي جدول:
- العمود A: [الوصف]
- العمود B: [الوصف]
- العمود C: [الوصف]

أريد صيغة [تحسب/تبحث/تقارن] [الهدف المحدد].

اكتب لي الصيغة مع شرح كل جزء.`,
    promptEn: `In Excel, I have a table:
- Column A: [description]
- Column B: [description]
- Column C: [description]

I need a formula that [calculates/searches/compares] [specific goal].

Write the formula with explanation of each part.`
  }
];

const PROMPT_CATEGORIES = {
  all: { name: 'جميع الـ Prompts', nameEn: 'All Prompts', icon: '🌟' },
  email: { name: 'البريد الإلكتروني', nameEn: 'Email', icon: '📧' },
  meetings: { name: 'الاجتماعات', nameEn: 'Meetings', icon: '📋' },
  documents: { name: 'الوثائق', nameEn: 'Documents', icon: '📄' },
  communication: { name: 'التواصل', nameEn: 'Communication', icon: '💬' },
  planning: { name: 'التخطيط', nameEn: 'Planning', icon: '📅' },
  hr: { name: 'الموارد البشرية', nameEn: 'HR', icon: '👥' },
  translation: { name: 'الترجمة', nameEn: 'Translation', icon: '🌐' }
};
