import React from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { Course } from '@/data/academyData';
import { cn } from '@/lib/utils';
import { Clock, Video, Play, ArrowLeft, ClipboardCheck, Sparkles } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  index?: number;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, index = 0 }) => {
  const { progress, enrolledCourses, enrollCourse, setSelectedCourseId, setIsCourseModalOpen, navigate, user, setIsLoginModalOpen } = useAcademy();
  
  const courseProgress = progress[course.id] || 0;
  const isEnrolled = enrolledCourses.includes(course.id);
  const isCompleted = courseProgress >= 100;

  const getButtonText = () => {
    if (isCompleted) return 'اختبر نفسك';
    if (courseProgress > 0 || isEnrolled) return 'استكمال';
    return 'ابدأ الكورس';
  };

  const getButtonIcon = () => {
    if (isCompleted) return <ClipboardCheck className="w-4 h-4" />;
    if (courseProgress > 0) return <Play className="w-4 h-4" />;
    return <ArrowLeft className="w-4 h-4" />;
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCompleted) {
      if (!user) {
        setIsLoginModalOpen(true);
      } else {
        navigate('quiz');
      }
    } else {
      enrollCourse(course.id);
    }
  };

  const handleCardClick = () => {
    setSelectedCourseId(course.id);
    setIsCourseModalOpen(true);
  };

  const levelConfig = {
    'مبتدئ': { bg: 'bg-success/15', text: 'text-success', border: 'border-success/30' },
    'متوسط': { bg: 'bg-warning/15', text: 'text-warning', border: 'border-warning/30' },
    'متقدم': { bg: 'bg-destructive/15', text: 'text-destructive', border: 'border-destructive/30' },
  };

  const level = levelConfig[course.level];

  return (
    <div
      className="group relative bg-card rounded-3xl border border-border/50 overflow-hidden card-interactive cursor-pointer animate-fade-in-up"
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={handleCardClick}
    >
      {/* Shimmer Effect */}
      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Completed Badge */}
      {isCompleted && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 bg-success/90 text-success-foreground rounded-full text-xs font-bold shadow-lg">
          <Sparkles className="w-3 h-3" />
          <span>مكتمل</span>
        </div>
      )}

      {/* Header */}
      <div className="relative p-6 bg-gradient-to-br from-primary/8 via-secondary/5 to-accent/8">
        {/* Icon */}
        <div className="relative w-18 h-18 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
          <i className={`${course.icon} text-2xl text-primary-foreground`} />
        </div>
        
        {/* Level Badge */}
        <span className={cn(
          "absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold border",
          level.bg, level.text, level.border
        )}>
          {course.level}
        </span>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        {/* Title */}
        <h3 className="text-lg font-bold text-foreground group-hover:text-gradient-vibrant transition-all duration-300 line-clamp-1">
          {course.title}
        </h3>
        
        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>{course.duration}</span>
          </span>
          <span className="flex items-center gap-2 text-muted-foreground">
            <Video className="w-4 h-4 text-secondary" />
            <span>{course.lessons} درس</span>
          </span>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground font-medium">التقدم</span>
            <span className={cn(
              "font-bold",
              isCompleted ? "text-success" : "text-primary"
            )}>{courseProgress}%</span>
          </div>
          <div className="h-2.5 bg-muted/80 rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-700",
                isCompleted 
                  ? "bg-gradient-to-l from-success to-success/70" 
                  : "bg-gradient-to-l from-primary via-secondary to-accent"
              )}
              style={{ width: `${courseProgress}%` }}
            />
          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleClick}
          className={cn(
            "w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-500 group/btn",
            isCompleted 
              ? "bg-success text-success-foreground hover:shadow-lg"
              : "bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow hover:shadow-neon hover:scale-[1.02]"
          )}
        >
          <span className="group-hover/btn:scale-110 transition-transform duration-300">{getButtonIcon()}</span>
          <span>{getButtonText()}</span>
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
