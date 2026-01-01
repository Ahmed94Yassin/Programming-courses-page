import React from 'react';

const AboutPage: React.FC = () => {
  const missions = [
    { icon: 'fas fa-bullseye', title: 'رسالتنا', description: 'تقديم تعليم تقني متميز في مجال البرمجة والذكاء الاصطناعي للشباب العربي' },
    { icon: 'fas fa-eye', title: 'رؤيتنا', description: 'أن نكون الوجهة الأولى للتعلم التقني في العالم العربي' },
    { icon: 'fas fa-flag', title: 'أهدافنا', description: 'تخريج 100,000 مبرمج ومتخصص في الذكاء الاصطناعي خلال 5 سنوات' },
  ];

  const team = [
    { name: 'أحمد محمد', role: 'مدرب Python' },
    { name: 'سارة علي', role: 'خبيرة AI' },
    { name: 'محمد خالد', role: 'مهندس بيانات' },
  ];

  return (
    <section className="py-8">
      <div className="relative py-16 mb-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">عن <span className="bg-gradient-to-l from-primary via-secondary to-accent bg-clip-text text-transparent">الأكاديمية</span></h1>
          <p className="text-lg text-muted-foreground">رسالتنا ورؤيتنا وأهدافنا</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid md:grid-cols-3 gap-6">
          {missions.map((item, i) => (
            <div key={i} className="bg-card rounded-2xl border border-border/50 p-8 text-center shadow-soft hover:shadow-glow transition-all duration-500">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-glow">
                <i className={`${item.icon} text-2xl text-primary-foreground`} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-extrabold mb-8">فريق <span className="bg-gradient-to-l from-primary to-secondary bg-clip-text text-transparent">العمل</span></h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {team.map((member, i) => (
              <div key={i} className="bg-card rounded-2xl border border-border/50 p-6 text-center shadow-soft">
                <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-user text-3xl text-primary" />
                </div>
                <h4 className="font-bold text-foreground">{member.name}</h4>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;