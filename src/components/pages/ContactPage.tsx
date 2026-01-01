import React, { useState } from 'react';
import { useAcademy } from '@/context/AcademyContext';
import { subjectNames } from '@/data/academyData';
import { toast } from '@/hooks/use-toast';

const ContactPage: React.FC = () => {
  const { messages, addMessage, user } = useAcademy();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast({ title: 'خطأ', description: 'يرجى ملء جميع الحقول', variant: 'destructive' });
      return;
    }
    addMessage({ ...form, subject: subjectNames[form.subject] || form.subject, date: new Date().toISOString() });
    setForm({ name: '', email: '', subject: '', message: '' });
    toast({ title: 'تم الإرسال', description: 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً 📧' });
  };

  const contactInfo = [
    { icon: 'fas fa-envelope', title: 'البريد الإلكتروني', value: 'ahmedyassin1900900@gmail.com' },
    { icon: 'fas fa-phone', title: 'الهاتف', value: '+201016707108', dir: 'ltr' },
    { icon: 'fas fa-map-marker-alt', title: 'العنوان', value: 'جمهورية مصر العربية، محافظة أسيوط، مركز منفلوط' },
  ];

  return (
    <section className="py-8">
      <div className="relative py-16 mb-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">اتصل <span className="bg-gradient-to-l from-primary via-secondary to-accent bg-clip-text text-transparent">بنا</span></h1>
          <p className="text-lg text-muted-foreground">نحن هنا لمساعدتك في رحلة التعلم</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border/50 p-8 shadow-soft space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2"><i className="fas fa-user text-primary" />الاسم الكامل</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="أدخل اسمك الكامل" />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2"><i className="fas fa-envelope text-primary" />البريد الإلكتروني</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="أدخل بريدك الإلكتروني" />
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2"><i className="fas fa-tag text-primary" />الموضوع</label>
              <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="">اختر موضوع الرسالة</option>
                <option value="support">دعم فني</option>
                <option value="courses">استفسار عن الكورسات</option>
                <option value="payment">مشكلة في الدفع</option>
                <option value="partnership">شراكة</option>
                <option value="other">أخرى</option>
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2"><i className="fas fa-comment-dots text-primary" />الرسالة</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5} className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" placeholder="اكتب رسالتك هنا..." />
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-l from-primary to-secondary text-primary-foreground rounded-xl font-bold shadow-glow hover:shadow-neon transition-all duration-300">
              <i className="fas fa-paper-plane" /><span>إرسال الرسالة</span>
            </button>
          </form>

          <div className="space-y-6">
            {contactInfo.map((info, i) => (
              <div key={i} className="bg-card rounded-2xl border border-border/50 p-6 shadow-soft flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className={`${info.icon} text-primary`} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{info.title}</h4>
                  <p className="text-muted-foreground" dir={info.dir}>{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;