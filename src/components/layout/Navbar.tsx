import React from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { cn } from '@/lib/utils';
import { Brain, Home, LayoutDashboard, GraduationCap, HelpCircle, Route, Mail, Info, LogIn, LogOut, Menu, X } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';

const navItems = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, requiresAuth: true },
  { id: 'courses', label: 'الكورسات', icon: GraduationCap },
  { id: 'quiz', label: 'الاختبارات', icon: HelpCircle, requiresAuth: true },
  { id: 'paths', label: 'المسارات', icon: Route },
  { id: 'contact', label: 'اتصل بنا', icon: Mail },
  { id: 'about', label: 'عن الأكاديمية', icon: Info },
];

const Navbar: React.FC = () => {
  const { 
    user, 
    logout, 
    currentPage, 
    navigate, 
    setIsLoginModalOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  } = useAcademy();

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.requiresAuth && !user) {
      setIsLoginModalOpen(true);
      return;
    }
    navigate(item.id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 glass-vibrant border-b border-primary/10 shadow-soft">
        <div className="relative overflow-hidden">
          {/* Animated gradient line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20 gap-4">
              {/* Logo */}
              <div 
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => navigate('home')}
              >
                <div className="relative w-12 h-12 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl flex items-center justify-center shadow-glow transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-light/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Brain className="w-6 h-6 text-primary-foreground relative z-10" />
                </div>
                <div className="hidden sm:block">
                  <span className="text-xl font-extrabold text-gradient-vibrant">
                    أكاديمية الذكاء
                  </span>
                  <p className="text-xs text-muted-foreground -mt-1">تعلم • طور • انطلق</p>
                </div>
              </div>

              {/* Desktop Nav Links */}
              <div className="hidden lg:flex items-center gap-1 bg-muted/50 rounded-2xl p-1.5">
                {navItems.map((item) => {
                  if (item.requiresAuth && !user) return null;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item)}
                      className={cn(
                        "relative flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300",
                        currentPage === item.id
                          ? "bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow"
                          : "text-muted-foreground hover:text-foreground hover:bg-card/80"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                {/* User Button / Menu */}
                {!user ? (
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className={cn(
                      "relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-500 overflow-hidden group",
                      "bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow hover:shadow-neon hover:scale-105"
                    )}
                  >
                    <span className="absolute inset-0 bg-gradient-to-l from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <LogIn className="w-4 h-4 relative z-10" />
                    <span className="hidden sm:inline relative z-10">تسجيل الدخول</span>
                  </button>
                ) : (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="relative flex items-center gap-3 px-4 py-2.5 rounded-xl font-semibold transition-all duration-300 bg-card border border-border text-foreground hover:shadow-soft">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold">
                          {user.username.charAt(0)}
                        </div>
                        <div className="hidden sm:flex flex-col text-left">
                          <span className="text-sm font-semibold">{user.username}</span>
                          <span className="text-xs text-muted-foreground">{user.email}</span>
                        </div>
                      </button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" sideOffset={8}>
                      <div className="px-4 py-3">
                        <p className="font-semibold">{user.username}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onSelect={() => { navigate('dashboard'); }}>
                        لوحة التحكم
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => { logout(); }}>
                        تسجيل الخروج
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden w-12 h-12 glass-vibrant border border-primary/20 rounded-xl flex items-center justify-center text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-glow"
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-y-0 right-0 w-80 glass z-40 shadow-2xl transition-all duration-500 lg:hidden border-l border-primary/10",
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Header */}
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-gradient-vibrant">أكاديمية الذكاء</span>
          </div>
        </div>

        {/* Nav Items */}
        <div className="p-4 pt-6 space-y-2">
          {navItems.map((item) => {
            if (item.requiresAuth && !user) return null;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-medium transition-all duration-300",
                  currentPage === item.id
                    ? "bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* User Section */}
        {user && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border/50">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                {user.username.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm">{user.username}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-foreground/30 backdrop-blur-md z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
