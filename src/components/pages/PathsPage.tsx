import React from 'react';
import { useAcademy } from '@/context/AcademyContext';

const PathsPage: React.FC = () => {
  const { user, navigate, setIsLoginModalOpen } = useAcademy();

  const paths = [
    { id: 1, icon: 'fas fa-globe', title: 'مسار مطور ويب متكامل', description: 'احتراف تطوير الفرونت اند الأمامي والخلفي باستخدام أحدث التقنيات', duration: '6 أشهر', courses: 15, students: 7500, featured: false },
    { id: 2, icon: 'fas fa-brain', title: 'مسار الذكاء الاصطناعي', description: 'تعلم الآلة والتعلم العميق وتطبيقاتها العملية', duration: '8 أشهر', courses: 18, students: 10000, featured: true },
    { id: 3, icon: 'fas fa-mobile-alt', title: 'مسار مطور تطبيقات', description: 'تطوير تطبيقات الموبايل لأندرويد وآيفون باستخدام Flutter و React Native', duration: '7 أشهر', courses: 14, students: 5500, featured: false },
  ];

  const handleStart = () => {
    if (!user) {
      setIsLoginModalOpen(true);
    } else {
      navigate('courses');
    }
  };

  return (
    <section className="py-8">
      <div className="relative py-16 mb-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
            المسارات <span className="bg-gradient-to-l from-primary via-secondary to-accent bg-clip-text text-transparent">التعليمية</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">خطط تعلم منظمة تقودك إلى أهدافك المهنية</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paths.map((path) => (
            <div key={path.id} className={`relative bg-card rounded-2xl border ${path.featured ? 'border-primary shadow-glow' : 'border-border/50'} p-6 shadow-soft`}>
              {path.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-l from-primary to-secondary text-primary-foreground text-xs font-bold rounded-full">الأكثر طلباً</span>}
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-glow">
                  <i className={`${path.icon} text-xl text-primary-foreground`} />
                </div>
                <span className="flex items-center gap-1 text-sm text-muted-foreground"><i className="fas fa-clock" />{path.duration}</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{path.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{path.description}</p>
              <div className="flex gap-4 text-xs text-muted-foreground mb-6">
                <span><i className="fas fa-book ml-1" />{path.courses} كورس</span>
                <span><i className="fas fa-users ml-1" />{path.students.toLocaleString()}+ طالب</span>
              </div>
              <button onClick={handleStart} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-l from-primary to-secondary text-primary-foreground rounded-xl font-semibold shadow-glow hover:shadow-neon transition-all duration-300">
                <i className="fas fa-play" /><span>ابدأ المسار</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PathsPage;