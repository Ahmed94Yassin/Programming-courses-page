import React from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { categoryNames } from '@/data/academyData';
import { BookOpen, CheckCheck, ClipboardCheck, Star, Play, Sparkles } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const { user, courses, progress, enrolledCourses, quizResults, navigate } = useAcademy();

  if (!user) return null;

  // Calculate stats
  const enrolledCount = enrolledCourses.length;
  const completedCount = Object.values(progress).filter(p => p >= 100).length;
  const quizzesCount = Object.keys(quizResults).length;
  const averageScore = quizzesCount > 0
    ? Math.round(Object.values(quizResults).reduce((a, b) => a + b.score, 0) / quizzesCount)
    : 0;

  const totalProgress = enrolledCount > 0
    ? Math.round(Object.values(progress).reduce((a, b) => a + b, 0) / (enrolledCount * 100) * 100)
    : 0;

  const stats = [
    { icon: BookOpen, value: enrolledCount, label: 'كورسات مسجل بها', gradient: 'from-primary to-secondary' },
    { icon: CheckCheck, value: completedCount, label: 'كورسات مكتملة', gradient: 'from-success to-success/70' },
    { icon: ClipboardCheck, value: quizzesCount, label: 'اختبارات أنجزتها', gradient: 'from-warning to-tertiary' },
    { icon: Star, value: `${averageScore}%`, label: 'متوسط الدرجات', gradient: 'from-accent to-secondary' },
  ];

  const categories = ['web', 'app', 'backend', 'ai'];
  const categoryProgress = categories.map(cat => {
    const catCourses = courses.filter(c => c.category === cat);
    const catEnrolled = catCourses.filter(c => enrolledCourses.includes(c.id));
    const catProgress = catEnrolled.length > 0
      ? Math.round(catEnrolled.reduce((a, c) => a + (progress[c.id] || 0), 0) / catEnrolled.length)
      : 0;
    return { category: cat, name: categoryNames[cat], progress: catProgress };
  });

  const enrolledCoursesList = enrolledCourses.map(id => courses.find(c => c.id === id)).filter(Boolean);

  const circumference = 2 * Math.PI * 80;
  const offset = circumference - (totalProgress / 100) * circumference;

  return (
    <section className="py-8">
      {/* Page Header */}
      <div className="relative py-20 mb-12 overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="absolute -top-40 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 glass-vibrant rounded-full shadow-lg mb-6">
            <Sparkles className="w-5 h-5 text-tertiary animate-pulse" />
            <span className="text-sm font-semibold text-gradient-vibrant">مرحباً {user.username}</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold mb-6">
            <span className="text-foreground">لوحة التحكم </span>
            <span className="text-gradient-vibrant">الخاصة بك</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            تابع تقدمك وإنجازاتك في رحلة التعلم واكتشف المزيد
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="group glass-vibrant rounded-3xl p-6 hover-lift cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-glow transition-all duration-500`}>
                  <Icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Progress Chart */}
          <div className="glass-vibrant rounded-3xl p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <i className="fas fa-chart-pie text-primary-foreground" />
              </div>
              التقدم الإجمالي
            </h3>
            <div className="flex items-center justify-center">
              <div className="relative w-56 h-56">
                <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="50%" stopColor="hsl(var(--secondary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="14"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    className="transition-all duration-1000"
                    style={{ filter: 'drop-shadow(0 0 10px hsl(var(--primary) / 0.5))' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold text-gradient-vibrant">{totalProgress}%</span>
                  <small className="text-muted-foreground font-medium">مكتمل</small>
                </div>
              </div>
            </div>
          </div>

          {/* Category Progress */}
          <div className="glass-vibrant rounded-3xl p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center">
                <i className="fas fa-layer-group text-primary-foreground" />
              </div>
              التقدم حسب الفئة
            </h3>
            <div className="space-y-5">
              {categoryProgress.map((cat, index) => (
                <div key={cat.category} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground font-semibold">{cat.name}</span>
                    <span className="text-primary font-bold">{cat.progress}%</span>
                  </div>
                  <div className="h-3 bg-muted/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-primary via-secondary to-accent rounded-full transition-all duration-700"
                      style={{ width: `${cat.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="glass-vibrant rounded-3xl p-8">
          <h3 className="flex items-center gap-3 text-xl font-bold mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <i className="fas fa-graduation-cap text-primary-foreground" />
            </div>
            الكورسات المسجل بها
          </h3>
          
          {enrolledCoursesList.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {enrolledCoursesList.map((course, index) => {
                if (!course) return null;
                const courseProgress = progress[course.id] || 0;
                const isCompleted = courseProgress >= 100;
                return (
                  <div 
                    key={course.id}
                    className="group bg-card rounded-2xl border border-border/50 p-5 hover:shadow-glow hover:border-primary/30 transition-all duration-500 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${isCompleted ? 'from-success to-success/70' : 'from-primary to-secondary'} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <i className={`${course.icon} text-primary-foreground`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-foreground line-clamp-1">{course.title}</h4>
                        <p className="text-xs text-muted-foreground">{categoryNames[course.category]}</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-muted-foreground">{courseProgress}% مكتمل</span>
                      <span className="text-muted-foreground">{course.lessons} درس</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'bg-success' : 'bg-gradient-to-l from-primary to-secondary'}`}
                        style={{ width: `${courseProgress}%` }}
                      />
                    </div>
                    <button
                      onClick={() => isCompleted ? navigate('quiz') : null}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-success text-success-foreground hover:shadow-lg' 
                          : 'bg-gradient-to-l from-primary to-secondary text-primary-foreground hover:shadow-glow'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <ClipboardCheck className="w-4 h-4" />
                          اختبر نفسك
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          استمر
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg">
                لم تسجل في أي كورس بعد.{' '}
                <button onClick={() => navigate('courses')} className="text-primary hover:underline font-semibold">
                  استكشف الكورسات
                </button>
              </p>
            </div>
          )}
        </div>

        {/* Quiz Results */}
        <div className="glass-vibrant rounded-3xl p-8">
          <h3 className="flex items-center gap-3 text-xl font-bold mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
              <i className="fas fa-clipboard-list text-primary-foreground" />
            </div>
            نتائج الاختبارات
          </h3>
          
          {Object.keys(quizResults).length > 0 ? (
            <div className="space-y-4">
              {Object.entries(quizResults).map(([courseId, result], index) => {
                const course = courses.find(c => c.id === parseInt(courseId));
                if (!course) return null;
                const isPassed = result.score >= 60;
                return (
                  <div 
                    key={courseId}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card rounded-2xl border border-border/50 p-5 hover:shadow-soft transition-all duration-300 animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${isPassed ? 'from-success to-success/70' : 'from-destructive to-destructive/70'} rounded-xl flex items-center justify-center`}>
                        <i className={`${course.icon} text-primary-foreground`} />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{course.title}</h4>
                        <p className="text-xs text-muted-foreground">
                          {new Date(result.date).toLocaleDateString('ar-SA')} • {result.correctAnswers}/{result.totalQuestions} إجابات صحيحة
                        </p>
                      </div>
                    </div>
                    <div className={`px-5 py-2.5 rounded-xl font-bold text-lg ${
                      isPassed 
                        ? 'bg-success/15 text-success border border-success/30' 
                        : 'bg-destructive/15 text-destructive border border-destructive/30'
                    }`}>
                      {result.score}%
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg">لم تجتز أي اختبار بعد. أكمل كورساً لفتح الاختبار الخاص به.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
