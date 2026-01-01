import React, { useState } from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { User, Mail, Lock, LogIn, UserPlus, Shield, X, Sparkles } from 'lucide-react';

const LoginModal: React.FC = () => {
  const { isLoginModalOpen, setIsLoginModalOpen, login, signup, user } = useAcademy();
  const { toast } = useToast();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [form, setForm] = useState({ username: '', email: '', password: '', name: '', confirmPassword: '' });
  const [error, setError] = useState('');

  if (!isLoginModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('الرجاء تعبئة البريد وكلمة المرور'); return; }
    const success = login(form.email, form.password, form.username);
    if (success) {
      setIsLoginModalOpen(false);
      // Show animated welcome toast
      toast({
        title: `مرحباً ${user?.username || form.username || form.email.split('@')[0]}!`,
        description: 'تم تسجيل الدخول بنجاح',
      });
      setForm({ username: '', email: '', password: '', name: '', confirmPassword: '' });
    }
    else { setError('بيانات الدخول غير صحيحة'); }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password || !form.confirmPassword) { setError('الرجاء تعبئة جميع الحقول'); return; }
    if (form.password.length < 6) { setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل'); return; }
    if (form.password !== form.confirmPassword) { setError('كلمة المرور غير متطابقة'); return; }
    const success = signup(form.name, form.email, form.password);
    if (success) {
      setIsLoginModalOpen(false);
      // Welcome the new user with a toast
      toast({
        title: `مرحباً ${form.name || form.email.split('@')[0]}!`,
        description: 'تم إنشاء الحساب وتسجيل الدخول بنجاح',
      });
      setForm({ username: '', email: '', password: '', name: '', confirmPassword: '' });
    }
    else { setError('هذا البريد مسجل من قبل'); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/40 backdrop-blur-md" 
        onClick={() => setIsLoginModalOpen(false)} 
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md glass rounded-3xl border border-primary/20 shadow-2xl overflow-hidden animate-zoom-in">
        {/* Decorative Elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
        
        {/* Header */}
        <div className="relative p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-glow">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {mode === 'login' ? 'مرحباً بعودتك!' : 'انضم إلينا'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {mode === 'login' ? 'سجل دخولك للمتابعة' : 'أنشئ حسابك الآن'}
                </p>
              </div>
            </div>
            <button 
              aria-label="إغلاق" 
              onClick={() => setIsLoginModalOpen(false)} 
              className="w-10 h-10 rounded-xl hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="relative p-6 space-y-6">
          {/* Mode Toggle */}
          <div className="flex gap-2 p-1.5 bg-muted/50 rounded-2xl">
            <button 
              onClick={() => { setMode('login'); setError(''); }} 
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-300",
                mode === 'login' 
                  ? 'bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <LogIn className="w-4 h-4" />
              <span>تسجيل الدخول</span>
            </button>
            <button 
              onClick={() => { setMode('signup'); setError(''); }} 
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-300",
                mode === 'signup' 
                  ? 'bg-gradient-to-l from-primary to-secondary text-primary-foreground shadow-glow' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <UserPlus className="w-4 h-4" />
              <span>إنشاء حساب</span>
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm font-medium animate-fade-in-up">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={mode === 'login' ? handleLogin : handleSignup} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <User className="w-4 h-4 text-primary" />
                  الاسم الكامل
                </label>
                <input 
                  type="text" 
                  value={form.name} 
                  onChange={e => setForm({ ...form, name: e.target.value })} 
                  className="w-full px-4 py-3.5 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder:text-muted-foreground" 
                  placeholder="أدخل اسمك الكامل" 
                />
              </div>
            )}
            
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Mail className="w-4 h-4 text-primary" />
                البريد الإلكتروني
              </label>
              <input 
                type="email" 
                value={form.email} 
                onChange={e => setForm({ ...form, email: e.target.value })} 
                className="w-full px-4 py-3.5 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder:text-muted-foreground" 
                placeholder="أدخل بريدك الإلكتروني" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Lock className="w-4 h-4 text-primary" />
                كلمة المرور
              </label>
              <input 
                type="password" 
                value={form.password} 
                onChange={e => setForm({ ...form, password: e.target.value })} 
                className="w-full px-4 py-3.5 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder:text-muted-foreground" 
                placeholder="أدخل كلمة المرور" 
              />
            </div>
            
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Lock className="w-4 h-4 text-secondary" />
                  تأكيد كلمة المرور
                </label>
                <input 
                  type="password" 
                  value={form.confirmPassword} 
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })} 
                  className="w-full px-4 py-3.5 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 placeholder:text-muted-foreground" 
                  placeholder="أعد إدخال كلمة المرور" 
                />
              </div>
            )}
            
            <button 
              type="submit" 
              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-l from-primary via-secondary to-accent text-primary-foreground rounded-xl font-bold text-lg shadow-glow hover:shadow-neon hover:scale-[1.02] transition-all duration-500"
            >
              {mode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
              <span>{mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}</span>
            </button>
          </form>
          
          {/* Security Note */}
          <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-2 pt-2">
            <Shield className="w-4 h-4 text-success" />
            سيتم حفظ بياناتك بشكل آمن على جهازك
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
