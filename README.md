# المساعد الإداري المحترف — الكورس التفاعلي

> **The Professional Administrative Assistant — Interactive Course**
>
> كورس تفاعلي شامل لتحويل المساعد الإداري من تنفيذي إلى شريك استراتيجي

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Made with HTML](https://img.shields.io/badge/Made_with-HTML5_CSS_JS-orange)]()
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-green)]()
[![Arabic](https://img.shields.io/badge/Language-Arabic_RTL-red)]()

---

## 📖 نظرة عامة

موقع تفاعلي ثنائي اللغة (عربي/إنجليزي) مبني على كتاب **"المساعد الإداري المحترف"** للمؤلف **م. قاسم محمد الدعّاس**. يحوّل محتوى الكتاب من قراءة سلبية إلى **تجربة تعليمية تفاعلية** مع أدوات تشتغل فعلياً في المتصفح.

### ✨ المميزات الرئيسية

- 📚 **١٨ فصلاً تفاعلياً** كل واحد ١٥-٣٥ دقيقة
- 🛠️ **١٤ أداة عملية** تشتغل فوراً (مولّد بريد، متتبع تقدم، مكتبة قوالب)
- 📋 **٥٠+ قالباً جاهزاً** بنسختين عربية وإنجليزية
- 🤖 **٢٢ AI Prompt احترافي** لـ ChatGPT، Claude، Gemini
- 📅 **خطة تطوير على ١٢ أسبوع** مع ٦٠ مهمة محددة
- 📊 **لوحة تقدم شخصية** مع رسوم بيانية
- 💾 **حفظ تلقائي** للتقدم في المتصفح (localStorage)
- 📱 **متجاوب بالكامل** على الموبايل والديسكتوب
- 🌐 **يعمل أوفلاين** بعد التحميل الأول
- 🔒 **خصوصية كاملة** — لا تتبّع، لا حسابات، لا خوادم خارجية

---

## 🚀 النشر على GitHub Pages

### الطريقة المباشرة (دقيقتان)

```bash
# 1. أنشئ مستودع على GitHub باسم اختياري (مثل: admin-course)

# 2. ارفع الملفات
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main

# 3. فعّل GitHub Pages
# اذهب إلى: Settings → Pages
# Source: Deploy from a branch
# Branch: main / (root)
# Save
```

بعد ٢-٣ دقائق سيكون موقعك على:
```
https://USERNAME.github.io/REPO_NAME
```

### نشر مع نطاق مخصص (Custom Domain)

١. أضف ملف `CNAME` يحتوي على نطاقك:
```
your-domain.com
```

٢. في إعدادات DNS عند مزود نطاقك، أضف:
```
A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
CNAME www   USERNAME.github.io
```

---

## 📁 هيكل المشروع

```
admin-course/
├── index.html                      # الصفحة الرئيسية
├── README.md                       # هذا الملف
├── LICENSE                         # رخصة MIT
│
├── css/
│   ├── main.css                    # نظام التصميم الرئيسي
│   └── tools.css                   # تنسيقات الأدوات
│
├── js/
│   ├── storage.js                  # نظام التخزين (localStorage)
│   └── main.js                     # دوال مشتركة
│
├── data/
│   ├── chapters.js                 # محتوى الفصول الـ ١٨
│   ├── prompts.js                  # ٢٢ AI Prompt
│   ├── templates.js                # قوالب البريد
│   ├── scenarios.js                # ١٠ سيناريوهات
│   ├── shortcuts.js                # ٥٠+ اختصار
│   └── weekly-plan.js              # خطة ١٢ أسبوع
│
├── pages/
│   ├── chapter-01.html → 18.html   # ١٨ صفحة فصل
│   ├── about.html                  # عن الكورس
│   ├── dashboard.html              # لوحة التقدم
│   └── 12-week-plan.html           # نظرة على الخطة
│
└── tools/                          # ١٤ أداة تفاعلية
    ├── self-assessment.html        # تقييم الصفات السبع
    ├── manager-quiz.html           # اكتشاف نمط المدير
    ├── email-generator.html        # مولّد البريد
    ├── meeting-agenda.html         # مولّد جدول الأعمال
    ├── daily-planner.html          # المخطط اليومي ٢-٢-٢
    ├── time-audit.html             # تحليل الوقت
    ├── inbox-zero.html             # متتبع البريد
    ├── para-organizer.html         # منظّم PARA
    ├── checklist-builder.html      # منشئ القوائم
    ├── shortcuts-library.html      # مكتبة الاختصارات
    ├── templates-library.html      # مكتبة القوالب
    ├── prompts-library.html        # مكتبة AI
    ├── scenarios-simulator.html    # محاكي السيناريوهات
    ├── 12-week-tracker.html        # متتبع الخطة
    └── glossary.html               # قاموس المصطلحات
```

---

## 🛠️ كيف تستخدم الكورس؟

### ١. للمتدرب

١. ادخل على `index.html`  
٢. ابدأ من **الفصل الأول** أو اقفز للأداة التي تحتاجها  
٣. عند انتهاء كل فصل، انقر "أنهيت هذا الفصل" — يُحفظ تلقائياً  
٤. تابع تقدمك في **لوحة التقدم** (`pages/dashboard.html`)

### ٢. للمعلم/المدرّب

يمكنك استخدام الكورس كمنهج لدورات تدريبية:
- اطبع الفصول كـ PDF (Ctrl+P في المتصفح)  
- استخدم الأدوات في التدريب الجماعي  
- خصّص خطة الـ ١٢ أسبوع لشركتك

### ٣. للمطوّر

كل المحتوى في ملفات `data/*.js` — يمكنك تعديل/إضافة فصول وأدوات بسهولة.

---

## ⚙️ التشغيل المحلي

ما يحتاج خادم — افتح `index.html` مباشرة في المتصفح.

لتجربة محسّنة (للروابط النسبية):

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

افتح: `http://localhost:8000`

---

## 🎨 التخصيص

### تغيير الألوان

عدّل المتغيرات في `css/main.css`:

```css
:root {
  --color-navy-dark: #0a1f44;     /* الأزرق الأساسي */
  --color-gold: #d4af37;           /* الذهبي */
  --color-gold-light: #f0d264;     /* الذهبي الفاتح */
}
```

### إضافة فصل جديد

أضف فصلاً في `data/chapters.js` ثم نفّذ:

```bash
node build_chapters.js
```

---

## 🔧 المتطلبات التقنية

| المتصفح | الإصدار الأدنى |
|----------|------------------|
| Chrome   | 90+              |
| Firefox  | 88+              |
| Safari   | 14+              |
| Edge     | 90+              |

**لا حاجة لـ:**
- ❌ قاعدة بيانات
- ❌ خادم خلفي
- ❌ APIs خارجية (إلا Chart.js عبر CDN)

---

## 📊 الإحصائيات

| الفئة | العدد |
|-------|--------|
| الفصول التفاعلية | ١٨ |
| الأدوات العملية | ١٤ |
| القوالب الجاهزة | ٥٠+ |
| AI Prompts | ٢٢ |
| السيناريوهات التدريبية | ١٠ |
| الاختصارات | ٥٠+ |
| المصطلحات (قاموس) | ٧٠+ |
| مهام خطة ١٢ أسبوع | ٦٠ |

---

## 📜 الرخصة

موزّع تحت رخصة MIT. راجع ملف `LICENSE` لمزيد من التفاصيل.

---

## 👤 المؤلف

**Eng. Kaasem Mohammad Al-Daaas** — م. قاسم محمد الدعّاس

📘 الكتاب الأصلي: *المساعد الإداري المحترف*

---

<p align="center">
  <strong>تم البناء بشغف. صُمِّم للمحترفين.</strong><br>
  <em>Built with passion. Designed for professionals.</em>
</p>
