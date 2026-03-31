import { useState, useEffect } from 'react';
import {
  Code2,
  Globe,
  Smartphone,
  Shield,
  Zap,
  Users,
  ChevronRight,
  Star,
  CheckCircle,
  Menu,
  X,
  ArrowLeft,
  Play,
} from 'lucide-react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'تطوير الويب',
      description: 'نبني مواقع ويب احترافية بسرعة فائقة باستخدام أحدث التقنيات مثل React وNext.js',
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'تطبيقات الجوال',
      description: 'نطور تطبيقات جوال متميزة لنظامي iOS وAndroid بتجربة مستخدم استثنائية',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'الحلول السحابية',
      description: 'نوفر حلول سحابية متكاملة تضمن أداءً عالياً وتوسعاً سلساً لعملك',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'الأمن السيبراني',
      description: 'نحمي بياناتك وأنظمتك من التهديدات الإلكترونية بأحدث تقنيات الأمان',
    },
  ];

  const stats = [
    { number: '+500', label: 'مشروع منجز' },
    { number: '+200', label: 'عميل سعيد' },
    { number: '99%', label: 'نسبة الرضا' },
    { number: '24/7', label: 'دعم فني' },
  ];

  const testimonials = [
    {
      name: 'أحمد الراشد',
      role: 'الرئيس التنفيذي - شركة التقنية المتقدمة',
      content: 'تجربة رائعة! الفريق محترف جداً وأنجز المشروع في الوقت المحدد بجودة عالية.',
      rating: 5,
    },
    {
      name: 'سارة المنصور',
      role: 'مديرة التسويق - مجموعة الأمان',
      content: 'موقعنا الجديد تجاوز توقعاتنا. تصميم عصري وأداء ممتاز.',
      rating: 5,
    },
    {
      name: 'خالد العتيبي',
      role: 'مؤسس - Startup Hub',
      content: 'فريق يقبل التحديات ويقدم حلولاً إبداعية. أنصح بهم بشدة.',
      rating: 5,
    },
  ];

  const pricingPlans = [
    {
      name: 'الأساسي',
      price: '2,999',
      features: ['موقع ويب بسيط', '5 صفحات', 'تصميم متجاوب', 'تحسين محركات البحث'],
    },
    {
      name: 'الاحترافي',
      price: '7,999',
      popular: true,
      features: ['تطبيق ويب متكامل', 'صفحات غير محدودة', 'لوحة تحكم', 'دعم فني متميز'],
    },
    {
      name: 'المؤسسي',
      price: '15,999',
      features: ['حلول مخصصة بالكامل', 'تكامل أنظمة', 'إدارة محتوى متقدمة', 'مدير حساب خاص'],
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-l from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                تك نوفا
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-slate-300 hover:text-cyan-400 transition-colors">
                خدماتنا
              </a>
              <a href="#portfolio" className="text-slate-300 hover:text-cyan-400 transition-colors">
                أعمالنا
              </a>
              <a href="#pricing" className="text-slate-300 hover:text-cyan-400 transition-colors">
                الأسعار
              </a>
              <a href="#contact" className="text-slate-300 hover:text-cyan-400 transition-colors">
                تواصل معنا
              </a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button className="text-cyan-400 hover:text-cyan-300 font-medium">تسجيل الدخول</button>
              <button className="bg-gradient-to-l from-cyan-500 to-blue-600 px-6 py-2.5 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                ابدأ مشروعك
              </button>
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-4 py-6 space-y-4">
              <a href="#services" className="block text-slate-300 hover:text-cyan-400 py-2">
                خدماتنا
              </a>
              <a href="#portfolio" className="block text-slate-300 hover:text-cyan-400 py-2">
                أعمالنا
              </a>
              <a href="#pricing" className="block text-slate-300 hover:text-cyan-400 py-2">
                الأسعار
              </a>
              <a href="#contact" className="block text-slate-300 hover:text-cyan-400 py-2">
                تواصل معنا
              </a>
              <button className="w-full bg-gradient-to-l from-cyan-500 to-blue-600 px-6 py-3 rounded-xl font-medium mt-4">
                ابدأ مشروعك
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-cyan-900/20 via-slate-900 to-purple-900/20" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-medium">الأفضل في المنطقة العربية</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                نبني{' '}
                <span className="bg-gradient-to-l from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  المستقبل الرقمي
                </span>{' '}
                لشركتك
              </h1>

              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                حلول تقنية متكاملة تحول أفكارك إلى واقع رقمي مذهل. فريق محترف، تقنيات حديثة،
                ونتائج تتجاوز التوقعات.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button className="bg-gradient-to-l from-cyan-500 to-blue-600 px-8 py-4 rounded-xl font-medium text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all flex items-center gap-2">
                  احصل على استشارة مجانية
                  <ArrowLeft size={20} />
                </button>
                <button className="border border-slate-600 px-8 py-4 rounded-xl font-medium text-lg hover:bg-slate-800 transition-all flex items-center gap-2">
                  <Play size={20} />
                  شاهد أعمالنا
                </button>
              </div>

              <div className="flex items-center gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">{stat.number}</div>
                    <div className="text-slate-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-l from-cyan-500 to-blue-600 rounded-3xl blur-2xl opacity-20" />
                <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-slate-700">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="space-y-4">
                    <div className="bg-slate-700/50 rounded-xl p-4 font-mono text-sm">
                      <span className="text-cyan-400">const</span>{' '}
                      <span className="text-purple-400">TechNova</span> = {'{'}
                      <div className="text-slate-300 mr-4 mt-2">
                        <div>
                          <span className="text-cyan-400">mission</span>:{' '}
                          <span className="text-green-400">"Innovation"</span>,
                        </div>
                        <div>
                          <span className="text-cyan-400">vision</span>:{' '}
                          <span className="text-green-400">"Excellence"</span>,
                        </div>
                        <div>
                          <span className="text-cyan-400">impact</span>:{' '}
                          <span className="text-orange-400">500+</span>
                        </div>
                      </div>
                      {'}'}
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg h-20 border border-cyan-500/20"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-medium mb-4 block">خدماتنا المتميزة</span>
            <h2 className="text-4xl font-bold mb-4">
              حلول تقنية{' '}
              <span className="bg-gradient-to-l from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                متكاملة
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الخدمات التقنية المصممة خصيصاً لتلبية احتياجات عملك وتحقيق أهدافك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeFeature === index
                    ? 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-800/50 border-slate-700 hover:border-cyan-500/30'
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors ${
                    activeFeature === index
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-600'
                      : 'bg-slate-700'
                  }`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <span className="text-cyan-400 font-medium mb-4 block">معرض أعمالنا</span>
              <h2 className="text-4xl font-bold">
                مشاريع{' '}
                <span className="bg-gradient-to-l from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  ملهمة
                </span>
              </h2>
            </div>
            <button className="mt-4 md:mt-0 flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium">
              عرض جميع المشاريع
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'منصة التعليمية', category: 'تعليم', color: 'from-cyan-500 to-blue-600' },
              { title: 'تطبيق الصحة', category: 'صحة', color: 'from-purple-500 to-pink-600' },
              { title: 'متجر إلكتروني', category: 'تجارة', color: 'from-orange-500 to-red-600' },
              { title: 'لوحة التحكم', category: 'أعمال', color: 'from-green-500 to-teal-600' },
              { title: 'تطبيق توصيل', category: 'لوجستيات', color: 'from-yellow-500 to-orange-600' },
              { title: 'منصة اجتماعية', category: 'اجتماعيات', color: 'from-indigo-500 to-purple-600' },
            ].map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80`} />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors" />
                <div className="absolute bottom-0 right-0 p-6">
                  <span className="text-sm text-white/80 mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-l from-cyan-900/20 to-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-medium mb-4 block">آراء العملاء</span>
            <h2 className="text-4xl font-bold">ماذا يقول عملاؤنا</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">{testimonial.content}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-lg font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-slate-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-cyan-400 font-medium mb-4 block">خطط الأسعار</span>
            <h2 className="text-4xl font-bold mb-4">اختر الخطة المناسبة لك</h2>
            <p className="text-slate-400 text-lg">أسعار تنافسية مع جودة لا تُضاهى</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-2 border-cyan-500'
                    : 'bg-slate-800/50 border border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 right-8 bg-gradient-to-l from-cyan-500 to-blue-600 px-4 py-1 rounded-full text-sm font-medium">
                    الأكثر طلباً
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-slate-400"> ر.س</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle className="w-5 h-5 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-4 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-l from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/25'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                >
                  ابدأ الآن
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">هل أنت مستعد للبدء؟</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              دعنا نساعدك في تحويل فكرتك إلى واقع رقمي ناجح. تواصل معنا اليوم واحصل على استشارة
              مجانية
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-gradient-to-l from-cyan-500 to-blue-600 px-8 py-4 rounded-xl font-medium text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all">
                تواصل معنا الآن
              </button>
              <button className="border border-slate-600 px-8 py-4 rounded-xl font-medium text-lg hover:bg-slate-800 transition-all flex items-center gap-2">
                <Phone size={20} />
                +966 50 123 4567
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800/50 border-t border-slate-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <span className="text-xl font-bold">تك نوفا</span>
              </div>
              <p className="text-slate-400">
                شريكك التقني الموثوق لبناء المستقبل الرقمي
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-slate-400">
                <li>تطوير الويب</li>
                <li>تطبيقات الجوال</li>
                <li>الحلول السحابية</li>
                <li>الأمن السيبراني</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الشركة</h4>
              <ul className="space-y-2 text-slate-400">
                <li>من نحن</li>
                <li>المشاريع</li>
                <li>المدونة</li>
                <li>الوظائف</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-slate-400">
                <li>الرياض، المملكة العربية السعودية</li>
                <li>info@technova.sa</li>
                <li dir="ltr" className="text-right">+966 50 123 4567</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>© 2025 تك نوفا. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Phone({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default App;
