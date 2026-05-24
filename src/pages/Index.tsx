import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Activity,
  Baby,
  BarChart2,
  Brain,
  Building2,
  CheckCircle2,
  ChevronLeft,
  FileText,
  Heart,
  Menu,
  MessageSquare,
  Shield,
  ShieldCheck,
  Smartphone,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center shadow-brand">
              <Baby className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-brand-700 font-cairo">KidCare 360</span>
          </div>

          <div className="hidden md:flex items-center gap-7">
            {[
              { href: "#features", label: "المميزات" },
              { href: "#how-it-works", label: "كيف تعمل" },
              { href: "#testimonials", label: "آراء العملاء" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-brand-600 transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-gray-700">
              تسجيل الدخول
            </Button>
            <Button size="sm" className="bg-brand-600 hover:bg-brand-700 shadow-brand">
              ابدأ مجاناً
            </Button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-white rounded-2xl shadow-xl border border-gray-100 p-5 mb-4 flex flex-col gap-3"
          >
            {["المميزات", "كيف تعمل", "آراء العملاء"].map((label) => (
              <a
                key={label}
                href="#"
                className="text-gray-700 hover:text-brand-600 py-2 text-sm font-medium border-b border-gray-50 last:border-0"
              >
                {label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" size="sm" className="w-full">
                تسجيل الدخول
              </Button>
              <Button size="sm" className="w-full bg-brand-600 hover:bg-brand-700">
                ابدأ مجاناً
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-background font-cairo overflow-x-hidden" dir="rtl">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-brand-50 via-white to-teal-50/20" />
        <div className="absolute top-32 -left-24 w-80 h-80 bg-brand-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-16 right-0 w-64 h-64 bg-teal-100/40 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-right"
            >
              <motion.div variants={fadeUp}>
                <Badge variant="brand" className="mb-5 text-sm px-4 py-1 font-medium">
                  منصة رائدة في الجزائر والعالم العربي
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl lg:text-[3.25rem] font-bold text-gray-900 leading-tight mb-5"
              >
                رافق طفلك في{" "}
                <span className="relative text-brand-600 inline-block">
                  كل خطوة
                  <span className="absolute -bottom-1 right-0 left-0 h-1.5 bg-brand-200 rounded-full" />
                </span>{" "}
                من رحلة نموه
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                KidCare 360 منصة رقمية شاملة تربط روضتك بأهل الأطفال وتوفر متابعة دقيقة للنمو
                الجسدي والمهاري والصحي مع مشاركة فورية للتقارير.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  className="bg-brand-600 hover:bg-brand-700 shadow-brand text-base px-8 h-12"
                >
                  ابدأ مجاناً الآن
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand-200 text-brand-700 hover:bg-brand-50 text-base px-8 h-12"
                >
                  شاهد العرض التوضيحي
                </Button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-7 flex flex-wrap items-center gap-5 justify-center lg:justify-start text-sm text-gray-500"
              >
                {[
                  "تجربة مجانية 30 يوماً",
                  "بدون بطاقة ائتمان",
                  "دعم فني متواصل",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
              className="hidden lg:block"
            >
              <div className="relative mx-auto max-w-sm">
                <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-medium text-gray-400">متابعة الأطفال</span>
                    <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
                      مايو 2025
                    </span>
                  </div>

                  {[
                    { name: "ياسين بن علي", age: "4 سنوات", progress: 82, color: "bg-brand-500" },
                    { name: "سلمى حمداوي", age: "3 سنوات", progress: 67, color: "bg-violet-500" },
                    { name: "عمر الزياني", age: "5 سنوات", progress: 91, color: "bg-amber-500" },
                  ].map((child, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.12 }}
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 transition-colors mb-2 group"
                    >
                      <div
                        className={`w-10 h-10 ${child.color} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                      >
                        {child.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-semibold text-gray-800 truncate">
                            {child.name}
                          </span>
                          <span className="text-xs text-gray-400 flex-shrink-0 mr-2">
                            {child.progress}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${child.progress}%` }}
                            transition={{ delay: 0.7 + i * 0.12, duration: 0.9, ease: "easeOut" }}
                            className={`h-full ${child.color} rounded-full`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    className="mt-4 p-4 bg-brand-50 rounded-2xl flex items-center gap-3"
                  >
                    <div className="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <BarChart2 className="w-4 h-4 text-brand-700" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-brand-800">
                        التقرير الشهري جاهز
                      </div>
                      <div className="text-xs text-brand-500 mt-0.5">
                        أرسل تقرير مايو لأهل الأطفال
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating notification cards */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
                  className="absolute -top-5 -right-8 bg-white rounded-2xl shadow-lg border border-gray-100 px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Heart className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-800">صحة ممتازة</div>
                      <div className="text-xs text-gray-400">18 طفل اليوم</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, delay: 1.2, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-lg border border-gray-100 px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-brand-100 rounded-xl flex items-center justify-center">
                      <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-800">رسالة جديدة</div>
                      <div className="text-xs text-gray-400">أهل ياسين</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0 56L1440 56L1440 28C1200 56 960 0 720 28C480 56 240 0 0 28L0 56Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: "+850", label: "روضة مسجّلة", icon: Building2, color: "text-brand-600 bg-brand-50" },
              { value: "+23,400", label: "طفل على المنصة", icon: Baby, color: "text-violet-600 bg-violet-50" },
              { value: "+3,200", label: "معلمة نشطة", icon: Users, color: "text-amber-600 bg-amber-50" },
              { value: "96.3%", label: "رضا أولياء الأمور", icon: Star, color: "text-emerald-600 bg-emerald-50" },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center">
                <div
                  className={`w-13 h-13 w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-3`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1 font-poppins">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <Badge variant="brand" className="mb-4 text-sm">مميزاتنا</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              كل ما تحتاجه في مكان واحد
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              منصة متكاملة تجمع بين سهولة الاستخدام والقدرات المتقدمة لإدارة روضتك باحترافية
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {[
              {
                icon: Activity,
                title: "متابعة النمو الشامل",
                desc: "تتبع مؤشرات النمو الجسدي والحركي لكل طفل وفق معايير WHO العالمية مع تنبيهات ذكية للانحرافات.",
                bg: "bg-brand-50",
                iconColor: "text-brand-600",
              },
              {
                icon: Heart,
                title: "التقييم الصحي الدوري",
                desc: "سجّل الحوادث الصحية والتطعيمات والحساسيات، وأرسل إشعارات فورية لأهل الأطفال.",
                bg: "bg-red-50",
                iconColor: "text-red-500",
              },
              {
                icon: Brain,
                title: "تطوير المهارات المعرفية",
                desc: "اتبع مناهج تربوية معتمدة لتقييم وتنمية مهارات الذاكرة والتركيز والإبداع لدى الأطفال.",
                bg: "bg-violet-50",
                iconColor: "text-violet-600",
              },
              {
                icon: BarChart2,
                title: "تقارير وتحليلات ذكية",
                desc: "احصل على تقارير شهرية وسنوية مصوّرة ودقيقة جاهزة للطباعة أو المشاركة الفورية مع الأهل.",
                bg: "bg-blue-50",
                iconColor: "text-blue-600",
              },
              {
                icon: MessageSquare,
                title: "تواصل فوري مع الأهل",
                desc: "منصة تواصل مدمجة تتيح إرسال رسائل وصور وإشعارات لأهل الأطفال بضغطة واحدة.",
                bg: "bg-emerald-50",
                iconColor: "text-emerald-600",
              },
              {
                icon: Smartphone,
                title: "تطبيق الأهل المرافق",
                desc: "تطبيق خاص بأولياء الأمور يتيح متابعة نمو طفلهم ومشاهدة التقارير في أي وقت وأي مكان.",
                bg: "bg-amber-50",
                iconColor: "text-amber-600",
              },
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card className="h-full hover:shadow-card transition-all duration-300 hover:-translate-y-1 group border-0 shadow-sm">
                  <CardContent className="p-7">
                    <div
                      className={`w-12 h-12 ${feature.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How it Works ── */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <Badge variant="brand" className="mb-4 text-sm">كيف تعمل المنصة</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ابدأ خلال دقائق
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              أربع خطوات بسيطة تفصلك عن إدارة روضتك بشكل احترافي
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
          >
            <div className="hidden lg:block absolute top-10 right-[12.5%] left-[12.5%] h-px bg-gradient-to-l from-brand-100 via-brand-300 to-brand-100" />

            {[
              {
                step: "١",
                title: "سجّل روضتك",
                desc: "أنشئ حساباً مجانياً وأضف معلومات روضتك في أقل من 5 دقائق.",
                icon: Building2,
              },
              {
                step: "٢",
                title: "أضف الأطفال",
                desc: "استورد بيانات الأطفال أو أضفهم يدوياً مع ملفاتهم الصحية.",
                icon: Baby,
              },
              {
                step: "٣",
                title: "تابع التطور",
                desc: "سجّل القياسات والنشاطات والتقييمات يومياً من هاتفك أو جهازك اللوحي.",
                icon: Activity,
              },
              {
                step: "٤",
                title: "أرسل التقارير",
                desc: "ولّد تقارير شهرية مصوّرة وأرسلها لأهل الأطفال تلقائياً.",
                icon: FileText,
              },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center relative">
                <div className="relative inline-flex mb-6">
                  <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-brand-600" />
                  </div>
                  <div className="absolute -top-1.5 -right-1.5 w-7 h-7 bg-brand-600 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-brand">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-14"
          >
            <Badge variant="brand" className="mb-4 text-sm">آراء عملائنا</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ماذا يقول مستخدمونا
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                name: "سارة القاضي",
                role: "مديرة روضة النجوم البراقة، الجزائر العاصمة",
                content:
                  "KidCare 360 غيّر طريقة إدارتي للروضة بالكامل. التقارير التي كانت تأخذ ساعات أصبحت تُولَّد تلقائياً. الأهل سعداء جداً بمتابعة تطور أطفالهم.",
                avatar: "س",
                color: "bg-brand-600",
              },
              {
                name: "كريم بن عيسى",
                role: "ولي أمر، وهران",
                content:
                  "أخيراً أقدر أتابع نمو ابني يومياً من هاتفي. المنصة سهلة الاستخدام جداً وتعطيني تقارير مفصلة ومفهومة. شكراً للفريق على هذا العمل الرائع.",
                avatar: "ك",
                color: "bg-violet-600",
              },
              {
                name: "فاطمة يوسف",
                role: "معلمة أولى، روضة الأمل، قسنطينة",
                content:
                  "الواجهة بسيطة ومريحة جداً، حتى الزميلات غير المتمكنات من التقنية تعلمنها بسرعة. تواصلنا مع الأهل تحسّن كثيراً.",
                avatar: "ف",
                color: "bg-amber-600",
              },
            ].map((t, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card className="h-full hover:shadow-card transition-all duration-300 hover:-translate-y-1 border-0 shadow-sm">
                  <CardContent className="p-7">
                    <div className="flex gap-0.5 mb-5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-6">"{t.content}"</p>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                      >
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-gray-900">{t.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{t.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Security ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-l from-brand-700 to-brand-600 rounded-3xl p-10 lg:p-14 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-2 mb-5">
                  <ShieldCheck className="w-5 h-5 text-brand-200" />
                  <span className="text-brand-200 font-medium text-sm">أمان وخصوصية تامة</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  بيانات أطفالكم محمية بأعلى معايير الأمان
                </h2>
                <p className="text-brand-100 leading-relaxed text-sm mb-7">
                  نستخدم أحدث تقنيات التشفير وبنية تحتية آمنة لضمان حماية كاملة لجميع بيانات الأطفال
                  وعائلاتهم.
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    "تشفير SSL بمعيار 256-bit",
                    "نسخ احتياطية يومية آمنة",
                    "امتثال كامل لقوانين حماية البيانات",
                    "تحكم كامل في صلاحيات الوصول",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-brand-100">
                      <CheckCircle2 className="w-4 h-4 text-brand-300 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <div className="flex flex-col gap-4 w-full max-w-xs">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10">
                    <ShieldCheck className="w-10 h-10 text-white mx-auto mb-3" />
                    <div className="text-3xl font-bold font-poppins">99.9%</div>
                    <div className="text-brand-200 text-sm mt-1">وقت التشغيل المضمون</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                      <Zap className="w-6 h-6 text-white mx-auto mb-2" />
                      <div className="text-xl font-bold font-poppins">24/7</div>
                      <div className="text-brand-200 text-xs mt-0.5">دعم فني</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                      <Shield className="w-6 h-6 text-white mx-auto mb-2" />
                      <div className="text-xl font-bold font-poppins">ISO</div>
                      <div className="text-brand-200 text-xs mt-0.5">معتمد دولياً</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              جاهز لتحويل روضتك؟
            </h2>
            <p className="text-gray-500 mb-9 max-w-lg mx-auto leading-relaxed">
              انضم إلى مئات الروضات الجزائرية التي تثق بـ KidCare 360 لإدارة وتطوير خدماتها
              باحترافية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="xl"
                className="bg-brand-600 hover:bg-brand-700 shadow-brand font-semibold"
              >
                ابدأ تجربتك المجانية
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button size="xl" variant="outline" className="border-gray-200 font-semibold">
                تحدث مع فريقنا
              </Button>
            </div>
            <p className="mt-5 text-sm text-gray-400">
              30 يوماً مجاناً · بدون بطاقة ائتمان · ألغِ في أي وقت
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
                  <Baby className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white">KidCare 360</span>
              </div>
              <p className="text-sm leading-relaxed text-gray-500">
                منصة رقمية احترافية لإدارة ومتابعة رياض الأطفال في الجزائر والعالم العربي.
              </p>
            </div>

            {[
              {
                title: "المنصة",
                links: ["المميزات", "الأسعار", "الأمان", "التحديثات"],
              },
              {
                title: "الشركة",
                links: ["من نحن", "مدونة", "شراكات", "تواصل معنا"],
              },
              {
                title: "الدعم",
                links: ["مركز المساعدة", "دليل الاستخدام", "فيديوهات تعليمية", "الأسئلة الشائعة"],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-5 text-sm">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-gray-500 hover:text-brand-400 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
            <span>© 2025 KidCare 360. جميع الحقوق محفوظة.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-brand-400 transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="hover:text-brand-400 transition-colors">
                شروط الاستخدام
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
