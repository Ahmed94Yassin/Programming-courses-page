import React from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { Brain, ChevronLeft, Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Youtube, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const { navigate } = useAcademy();

  const quickLinks = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'courses', label: 'الكورسات' },
    { id: 'paths', label: 'المسارات' },
    { id: 'about', label: 'عن الأكاديمية' },
    { id: 'contact', label: 'اتصل بنا' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-background via-muted/30 to-muted/50 pt-20 pb-8 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute -top-40 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -top-40 left-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl flex items-center justify-center shadow-glow">
                <Brain className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-gradient-vibrant">
                  أكاديمية الذكاء
                </h3>
                <p className="text-xs text-muted-foreground">تعلم • طور • انطلق</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md text-lg">
              منصة تعليمية عربية رائدة متخصصة في البرمجة والذكاء الاصطناعي. نسعى لتمكين الشباب العربي من مهارات المستقبل وبناء جيل من المبدعين التقنيين.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-11 h-11 glass-vibrant rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary-foreground hover:bg-gradient-to-br hover:from-primary hover:to-secondary hover:shadow-glow transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-gradient-to-l from-primary to-secondary rounded-full" />
              روابط سريعة
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigate(link.id)}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-all duration-300 group"
                >
                  <ChevronLeft className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  <span className="font-medium">{link.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-gradient-to-l from-secondary to-accent rounded-full" />
              تواصل معنا
            </h4>
            <div className="space-y-4">
              <a 
                href="mailto:ahmedyassin1900900@gmail.com" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm">ahmedyassin1900900@gmail.com</span>
              </a>
              <a 
                href="tel:+201016707108" 
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <span dir="ltr" className="text-sm">+201016707108</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
            <p className="text-muted-foreground flex items-center gap-2">
              © {currentYear} أكاديمية الذكاء. جميع الحقوق محفوظة.
            </p>
            <p className="text-muted-foreground flex items-center gap-2 text-sm">
              صنع بـ <Heart className="w-4 h-4 text-destructive fill-destructive animate-pulse" /> للمجتمع العربي
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
