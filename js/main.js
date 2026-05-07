/**
 * المساعد الإداري المحترف - JavaScript الأساسي
 */

// =================================================================
// Toast Notifications
// =================================================================
function showToast(message, type = 'default') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // فعّل الانيميشن
  setTimeout(() => toast.classList.add('show'), 10);
  
  // إزالة بعد 3 ثوان
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// =================================================================
// Copy to Clipboard
// =================================================================
async function copyToClipboard(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    if (button) {
      const originalText = button.textContent;
      button.textContent = '✓ تم النسخ';
      button.classList.add('copied');
      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('copied');
      }, 2000);
    }
    showToast('تم النسخ إلى الحافظة', 'success');
    return true;
  } catch (err) {
    showToast('فشل النسخ، يرجى النسخ يدوياً', 'error');
    return false;
  }
}

// تفعيل أزرار النسخ تلقائياً
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-copy');
      let text = '';
      
      // الهدف يمكن أن يكون selector أو نص مباشر
      if (target.startsWith('#') || target.startsWith('.')) {
        const el = document.querySelector(target);
        if (el) text = el.textContent || el.value;
      } else {
        text = target;
      }
      
      copyToClipboard(text.trim(), btn);
    });
  });
});

// =================================================================
// Mobile Menu
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });
    
    // إغلاق عند الضغط على رابط
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
});

// =================================================================
// Tabs System
// =================================================================
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabsContainer => {
    const tabs = tabsContainer.querySelectorAll('.tab');
    const contents = document.querySelectorAll(`[data-tab-content="${tabsContainer.dataset.tabGroup}"]`);
    
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        
        // إزالة active من كل التابات
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        // تفعيل الحالي
        tab.classList.add('active');
        const targetContent = document.querySelector(`[data-tab-content="${tabsContainer.dataset.tabGroup}"][data-tab-id="${target}"]`);
        if (targetContent) targetContent.classList.add('active');
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initTabs);

// =================================================================
// تنسيق التاريخ بالعربية
// =================================================================
function formatDate(dateString) {
  const date = new Date(dateString);
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
                  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// =================================================================
// تحويل الأرقام لعربية
// =================================================================
function toArabicNumerals(num) {
  const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, d => arabicNumerals[d]);
}

// =================================================================
// تحديث شريط التقدم
// =================================================================
function updateProgressBar(selector, percent) {
  const bar = document.querySelector(selector);
  if (bar) {
    const fill = bar.querySelector('.progress-fill');
    if (fill) {
      fill.style.width = `${percent}%`;
    }
  }
}

// =================================================================
// إضافة تنبيه على الصفحة الأولى للزائر الجديد
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
  const data = Storage.getAll();
  if (!data.startDate || data.completedChapters.length === 0) {
    // زائر جديد - يمكن إضافة welcome message هنا
  }
  
  // تحديث أي عنصر يعرض التقدم العام
  document.querySelectorAll('[data-progress="overall"]').forEach(el => {
    const pct = Storage.getOverallProgress();
    if (el.classList.contains('progress-fill')) {
      el.style.width = `${pct}%`;
    } else {
      el.textContent = `${pct}%`;
    }
  });
  
  document.querySelectorAll('[data-progress="weekly"]').forEach(el => {
    const pct = Storage.getWeeklyProgress();
    if (el.classList.contains('progress-fill')) {
      el.style.width = `${pct}%`;
    } else {
      el.textContent = `${pct}%`;
    }
  });
});

// =================================================================
// Smooth scroll للروابط الداخلية
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href');
      if (target.length > 1) {
        const el = document.querySelector(target);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});

// =================================================================
// IntersectionObserver للأنيميشن عند الـ scroll
// =================================================================
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fadeUp');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
});
