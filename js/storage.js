/**
 * نظام التخزين المحلي للدورة
 * Storage System for Course Progress
 */

const StorageKey = 'admin-course-v1';

const Storage = {
  /**
   * احصل على كل البيانات
   */
  getAll() {
    try {
      const data = localStorage.getItem(StorageKey);
      return data ? JSON.parse(data) : this.getDefaults();
    } catch (e) {
      console.error('Storage error:', e);
      return this.getDefaults();
    }
  },
  
  /**
   * البيانات الافتراضية
   */
  getDefaults() {
    return {
      // فصول مكتملة
      completedChapters: [],
      // تقدم كل فصل (0-100)
      chapterProgress: {},
      // مهام خطة 12 أسبوع
      weeklyTasks: {},
      // تقييم الذات للصفات السبع
      selfAssessment: null,
      // نمط المدير
      managerType: null,
      // قوالب البريد المحفوظة
      savedEmails: [],
      // مهام المخطط اليومي
      dailyPlanner: {},
      // متتبع inbox zero
      inboxZeroLog: {},
      // ملفات PARA
      paraFiles: { projects: [], areas: [], resources: [], archive: [] },
      // مشاهدات الأدوات
      toolsViewed: [],
      // إعدادات
      settings: {
        language: 'ar',
        theme: 'light'
      },
      // تاريخ بدء الدورة
      startDate: new Date().toISOString(),
      // آخر نشاط
      lastActivity: new Date().toISOString()
    };
  },
  
  /**
   * احفظ كل البيانات
   */
  saveAll(data) {
    try {
      data.lastActivity = new Date().toISOString();
      localStorage.setItem(StorageKey, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Save error:', e);
      return false;
    }
  },
  
  /**
   * احصل على قيمة معينة
   */
  get(key) {
    const data = this.getAll();
    return data[key];
  },
  
  /**
   * احفظ قيمة معينة
   */
  set(key, value) {
    const data = this.getAll();
    data[key] = value;
    return this.saveAll(data);
  },
  
  /**
   * أكمل فصل
   */
  completeChapter(chapterNum) {
    const data = this.getAll();
    if (!data.completedChapters.includes(chapterNum)) {
      data.completedChapters.push(chapterNum);
    }
    data.chapterProgress[chapterNum] = 100;
    return this.saveAll(data);
  },
  
  /**
   * احصل على التقدم العام (0-100)
   */
  getOverallProgress() {
    const data = this.getAll();
    return Math.round((data.completedChapters.length / 18) * 100);
  },
  
  /**
   * تقدم خطة 12 أسبوع
   */
  getWeeklyProgress() {
    const data = this.getAll();
    const tasks = data.weeklyTasks;
    let totalCompleted = 0;
    let totalTasks = 0;
    
    for (const week in tasks) {
      for (const taskId in tasks[week]) {
        totalTasks++;
        if (tasks[week][taskId]) totalCompleted++;
      }
    }
    
    return totalTasks === 0 ? 0 : Math.round((totalCompleted / totalTasks) * 100);
  },
  
  /**
   * احفظ مهمة من خطة 12 أسبوع
   */
  toggleWeeklyTask(week, taskId, completed) {
    const data = this.getAll();
    if (!data.weeklyTasks[week]) data.weeklyTasks[week] = {};
    data.weeklyTasks[week][taskId] = completed;
    return this.saveAll(data);
  },
  
  /**
   * احصل على حالة مهمة
   */
  getWeeklyTask(week, taskId) {
    const data = this.getAll();
    return data.weeklyTasks[week] && data.weeklyTasks[week][taskId] === true;
  },
  
  /**
   * مسح كل البيانات
   */
  reset() {
    localStorage.removeItem(StorageKey);
    return true;
  },
  
  /**
   * تصدير البيانات
   */
  export() {
    const data = this.getAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin-course-progress-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },
  
  /**
   * استيراد البيانات
   */
  import(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          this.saveAll(data);
          resolve(data);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }
};

// اجعلها متاحة عالمياً
window.Storage = Storage;
