import React from 'react';
import { useAcademy } from '@/context/AcademyContext';
import CourseCard from './CourseCard';
import { Sparkles, Globe, Smartphone, Server, ArrowLeft } from 'lucide-react';

const CoursesSection: React.FC = () => {
  const { courses, navigate } = useAcademy();

  const featuredCourses = courses.slice(0, 4);
  const webCourses = courses.filter(c => c.category === 'web').slice(0, 3);
  const appCourses = courses.filter(c => c.category === 'app').slice(0, 3);
  const backendCourses = courses.filter(c => c.category === 'backend').slice(0, 3);

  const devSections = [
    {
      id: 'web',
      icon: Globe,
      title: 'الفرونت إند',
      subtitle: 'تعلم بناء مواقع وتطبيقات ويب احترافية بأحدث التقنيات',
      courses: webCourses,
      gradient: 'from-primary to-secondary',
    },
    {
      id: 'app',
      icon: Smartphone,
      title: 'التطبيقات',
      subtitle: 'تعلم بناء تطبيقات الموبايل لأندرويد وآيفون من الصفر',
      courses: appCourses,
      gradient: 'from-secondary to-accent',
    },
    {
      id: 'backend',
      icon: Server,
      title: 'الباك إند',
      subtitle: 'تعلم بناء APIs وقواعد البيانات وبنية الخوادم',
      courses: backendCourses,
      gradient: 'from-accent to-primary',
    },
  ];

  return (
    <div className="space-y-24">
      {/* Featured Courses */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative text-center mb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 glass-vibrant rounded-full shadow-lg mb-6">
            <Sparkles className="w-5 h-5 text-tertiary animate-pulse" />
            <span className="text-sm font-semibold text-gradient-vibrant">الأكثر طلباً</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            <span className="text-foreground">الكورسات </span>
            <span className="text-gradient-vibrant">المميزة</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            اختر من بين أفضل الكورسات المصممة خصيصاً لك من قبل خبراء عرب في مجال التقنية
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>

        <div className="text-center mt-14">
          <button
            onClick={() => navigate('courses')}
            className="group inline-flex items-center gap-3 px-8 py-4 glass-vibrant border-2 border-primary/20 text-foreground rounded-2xl font-bold text-lg hover:bg-primary hover:text-primary-foreground hover:border-transparent hover:shadow-glow transition-all duration-500"
          >
            <span>عرض جميع الكورسات</span>
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform duration-300" />
          </button>
        </div>
      </section>

      {/* Dev Sections */}
      {devSections.map((section, sectionIndex) => {
        const Icon = section.icon;
        return (
          <section 
            key={section.id}
            className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
          >
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
              <div className={`w-16 h-16 bg-gradient-to-br ${section.gradient} rounded-2xl flex items-center justify-center shadow-glow`}>
                <Icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-extrabold mb-2">
                  <span className="text-foreground">تطوير </span>
                  <span className="text-gradient-vibrant">{section.title}</span>
                </h2>
                <p className="text-lg text-muted-foreground">{section.subtitle}</p>
              </div>
              <button
                onClick={() => navigate('courses')}
                className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
              >
                <span>عرض الكل</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.courses.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index + sectionIndex * 3} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default CoursesSection;
