import React, { useEffect, useRef } from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { Sparkles, Rocket, Compass, CheckCircle, Users, BookOpen, Clock, Award } from 'lucide-react';

interface StatItem {
  count: number;
  label: string;
  icon: React.ReactNode;
  suffix: string;
}

const stats: StatItem[] = [
  { count: 50000, label: 'طالب نشط', icon: <Users className="w-6 h-6" />, suffix: '+' },
  { count: 150, label: 'كورس متاح', icon: <BookOpen className="w-6 h-6" />, suffix: '+' },
  { count: 2000, label: 'ساعة تعليمية', icon: <Clock className="w-6 h-6" />, suffix: '+' },
  { count: 95, label: 'نسبة النجاح', icon: <Award className="w-6 h-6" />, suffix: '%' },
];

const HeroSection: React.FC = () => {
  const { navigate, setIsLoginModalOpen, user } = useAcademy();
  const countersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach((counter) => {
              const target = parseInt(counter.getAttribute('data-target') || '0');
              animateCounter(counter as HTMLElement, target);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (countersRef.current) {
      observer.observe(countersRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounter = (element: HTMLElement, target: number) => {
    let count = 0;
    const speed = Math.ceil(target / 100);
    const timer = setInterval(() => {
      count += speed;
      if (count >= target) {
        count = target;
        clearInterval(timer);
      }
      element.textContent = count.toLocaleString();
    }, 20);
  };

  const handleStartLearning = () => {
    if (user) {
      navigate('courses');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const floatingCards = [
    { icon: 'fab fa-python', label: 'Python', color: 'from-primary to-primary-dark' },
    { icon: 'fas fa-brain', label: 'AI', color: 'from-secondary to-secondary-dark' },
    { icon: 'fas fa-robot', label: 'ML', color: 'from-accent to-accent-dark' },
    { icon: 'fas fa-chart-line', label: 'Data', color: 'from-tertiary to-warning' },
    { icon: 'fas fa-server', label: 'Backend', color: 'from-primary to-secondary' },
    { icon: 'fas fa-code', label: 'Frontend', color: 'from-secondary to-accent' },
    { icon: 'fas fa-mobile-alt', label: 'Apps', color: 'from-accent to-primary' },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 bg-mesh opacity-60" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-primary/30 to-transparent rounded-full blur-3xl animate-orb-pulse" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-gradient-to-br from-secondary/25 to-transparent rounded-full blur-3xl animate-orb-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute -bottom-40 right-1/3 w-[450px] h-[450px] bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-3xl animate-orb-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <span 
            key={i}
            className="absolute w-1.5 h-1.5 bg-gradient-to-br from-primary to-secondary rounded-full animate-float opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-right order-2 lg:order-1 space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 glass-vibrant rounded-full shadow-lg animate-fade-in-up">
              <Sparkles className="w-5 h-5 text-tertiary animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-l from-primary to-secondary bg-clip-text text-transparent">
                المنصة الأولى عربياً في الذكاء الاصطناعي
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-foreground">ابدأ رحلتك في</span>
              <br />
              <span className="text-gradient-vibrant">الذكاء الاصطناعي</span>
            </h1>

            {/* Description */}
            <p className="text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              تعلم البرمجة والذكاء الاصطناعي من الصفر إلى الاحتراف مع أفضل الخبراء العرب. اكتشف مستقبلك التقني معنا واحصل على شهادات معتمدة.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={handleStartLearning}
                className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-l from-primary via-primary-dark to-secondary text-primary-foreground rounded-2xl font-bold text-lg shadow-vibrant hover:shadow-neon hover:scale-105 transition-all duration-500 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-l from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Rocket className="w-5 h-5 relative z-10 group-hover:animate-bounce" />
                <span className="relative z-10">ابدأ التعلم مجاناً</span>
              </button>
              <button
                onClick={() => navigate('courses')}
                className="group flex items-center justify-center gap-3 px-8 py-4 glass-vibrant border-2 border-primary/20 text-foreground rounded-2xl font-semibold text-lg hover:bg-primary hover:text-primary-foreground hover:border-transparent hover:shadow-glow transition-all duration-500"
              >
                <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" />
                <span>استكشف الكورسات</span>
              </button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {['شهادات معتمدة', 'دعم فني 24/7', 'تعلم ذاتي', 'محتوى حصري'].map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Content */}
          <div className="relative order-1 lg:order-2 h-[400px] lg:h-[550px]" style={{ perspective: '1200px' }}>
            {/* Floating Tech Cards */}
            {floatingCards.map((card, index) => {
              const positions = [
                { top: '5%', right: '5%' },
                { top: '0%', right: '45%' },
                { top: '25%', right: '75%' },
                { top: '55%', right: '85%' },
                { top: '80%', right: '60%' },
                { top: '75%', right: '20%' },
                { top: '45%', right: '0%' },
              ];
              return (
                <div
                  key={index}
                  className={`absolute w-20 h-20 lg:w-24 lg:h-24 glass-vibrant rounded-2xl flex flex-col items-center justify-center gap-2 animate-float hover:scale-125 hover:shadow-neon transition-all duration-500 cursor-pointer group`}
                  style={{
                    ...positions[index],
                    animationDelay: `${index * 0.4}s`,
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div className={`w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${card.icon} text-lg lg:text-xl text-primary-foreground`} />
                  </div>
                  <span className="text-xs font-bold text-foreground">{card.label}</span>
                </div>
              );
            })}

            {/* Central Orb */}
            <div 
              className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-36 h-36 lg:w-44 lg:h-44"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Animated Rings */}
              {[1, 2, 3, 4].map((ring) => (
                <div
                  key={ring}
                  className="absolute inset-0 border-2 border-primary/20 rounded-full animate-orb-pulse"
                  style={{
                    animationDelay: `${ring * 0.4}s`,
                    transform: `scale(${1 + ring * 0.35})`
                  }}
                />
              ))}
              {/* Core Orb */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-full shadow-neon flex items-center justify-center animate-pulse-soft">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/80 to-accent/80 flex items-center justify-center">
                  <i className="fas fa-code text-4xl lg:text-5xl text-primary-foreground animate-bounce-soft" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div 
          ref={countersRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 mt-20 lg:mt-28"
        >
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group relative glass-vibrant rounded-3xl p-6 lg:p-8 text-center hover-lift cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:shadow-glow transition-all duration-500 text-primary-foreground">
                  {stat.icon}
                </div>
                <h3 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-2">
                  <span className="counter" data-target={stat.count}>0</span>
                  <span className="text-gradient-vibrant">{stat.suffix}</span>
                </h3>
                <p className="text-muted-foreground font-semibold">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
