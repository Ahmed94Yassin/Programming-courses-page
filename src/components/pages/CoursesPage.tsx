import React, { useState } from 'react';
import { useAcademy } from '@/context/AcademyContext';
import CourseCard from '@/components/courses/CourseCard';
import { cn } from '@/lib/utils';

const filters = [
  { id: 'all', label: 'الكل', icon: 'fas fa-th-large' },
  { id: 'web', label: 'تطوير الفرونت اند', icon: 'fas fa-globe' },
  { id: 'app', label: 'تطوير التطبيقات', icon: 'fas fa-mobile-alt' },
  { id: 'backend', label: 'باك إند', icon: 'fas fa-server' },
  { id: 'ai', label: 'ذكاء اصطناعي', icon: 'fas fa-brain' },
];

const CoursesPage: React.FC = () => {
  const { courses } = useAcademy();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = 
      searchQuery === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = activeFilter === 'all' || course.category === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="py-8">
      {/* Page Header */}
      <div className="relative py-16 mb-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
            الكورسات{' '}
            <span className="bg-gradient-to-l from-primary via-secondary to-accent bg-clip-text text-transparent">
              التعليمية
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اختر الكورس الذي يناسب مستواك واهتماماتك
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300",
                  activeFilter === filter.id
                    ? "bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                )}
              >
                <i className={filter.icon} />
                <span className="hidden sm:inline">{filter.label}</span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-80">
            <i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="ابحث عن كورس..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <i className="fas fa-search text-4xl text-muted-foreground mb-4" />
            <p className="text-muted-foreground">لم يتم العثور على كورسات مطابقة</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CoursesPage;