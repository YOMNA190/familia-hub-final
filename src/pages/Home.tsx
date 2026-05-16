import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Waves,
  PartyPopper,
  ChevronLeft,
  Phone,
  MapPin,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';
import { menuItems } from '@/lib/data';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 },
};

export default function Home() {
  const featuredItems = [
    menuItems[3], // نجرسكو
    menuItems[5], // كابتن مهران
    menuItems[7], // كفتة
    menuItems[10], // لحمة بالبصل
    menuItems[18], // تشيز كيك
    menuItems[24], // كفتة سندوتش
  ];

  return (
    <motion.div {...pageTransition}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#fefce8] py-16 md:py-24">
        {/* Decorative Circle */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#1e3a8a]/10 to-[#1e3a8a]/5 rounded-full -translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-right order-2 md:order-1"
            >
              <span className="inline-block px-4 py-1.5 bg-[#f97316]/10 text-[#f97316] rounded-full text-sm font-medium mb-4">
                وجهتك العائلية المثالية
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a8a] mb-2 leading-tight">
                فاميليا هاب
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#1e3a8a] mb-4">
                مكان واحد. لكل العائلة.
              </h2>
              <p className="text-[#64748b] text-lg leading-relaxed max-w-md mb-8">
                استمتع بأشهى المأكولات، تعلم السباحة، واحتفل بأجمل المناسبات في وجهة واحدة مصممة للعائلة بأكملها.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/order"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#f97316] text-white rounded-full font-semibold hover:brightness-110 transition-all active:scale-95 shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  اطلب الآن
                </Link>
                <Link
                  to="/academy"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1e3a8a] text-white rounded-full font-semibold hover:brightness-110 transition-all active:scale-95 shadow-md"
                >
                  <ArrowLeft className="w-5 h-5" />
                  احجز موعد
                </Link>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 md:order-2"
            >
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <motion.img
                  src="/images/hero.jpg"
                  alt="فاميليا هاب"
                  className="w-full h-auto object-cover"
                  animate={{ scale: [1, 1.05] }}
                  transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Restaurant */}
            <motion.div
              variants={item}
              className="bg-white rounded-2xl shadow-md border-t-4 border-[#f97316] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <UtensilsCrossed className="w-8 h-8 text-[#f97316] mb-4" />
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-2">المطعم</h3>
              <p className="text-[#64748b] leading-relaxed mb-4">
                تشكيلة واسعة من المشاوي والمكرونات والطواجن والحلويات. طعم أصيل وجودة لا تُضاهى.
              </p>
              <Link
                to="/menu"
                className="text-[#f97316] text-sm font-medium hover:underline inline-flex items-center gap-1"
              >
                تصفح المنيو
                <ChevronLeft className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Swimming Academy */}
            <motion.div
              variants={item}
              className="bg-white rounded-2xl shadow-md border-t-4 border-[#3b82f6] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <Waves className="w-8 h-8 text-[#3b82f6] mb-4" />
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-2">أكاديمية السباحة</h3>
              <p className="text-[#64748b] leading-relaxed mb-4">
                برامج تعليمية لجميع الأعمار تحت إشراف مدربين محترفين. من البراعم حتى الكبار.
              </p>
              <Link
                to="/academy"
                className="text-[#3b82f6] text-sm font-medium hover:underline inline-flex items-center gap-1"
              >
                تعرف على المواعيد
                <ChevronLeft className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Events Hall */}
            <motion.div
              variants={item}
              className="bg-white rounded-2xl shadow-md border-t-4 border-[#8b5cf6] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <PartyPopper className="w-8 h-8 text-[#8b5cf6] mb-4" />
              <h3 className="text-xl font-semibold text-[#1e3a8a] mb-2">قاعة المناسبات</h3>
              <p className="text-[#64748b] leading-relaxed mb-4">
                مساحة فسيحة مثالية لحفلات الأطفال، والمناسبات العائلية، والاحتفالات الخاصة.
              </p>
              <span className="text-[#8b5cf6] text-sm font-medium inline-flex items-center gap-1">
                احجز قاعتك
                <ChevronLeft className="w-4 h-4" />
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-16 bg-[#fff7ed]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#1e3a8a]">من قائمتنا</h2>
            <Link
              to="/menu"
              className="text-[#f97316] text-sm font-medium hover:underline inline-flex items-center gap-1"
            >
              عرض الكل
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex gap-4 snap-x snap-mandatory"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {featuredItems.map((menuItem) => (
                <motion.div
                  key={menuItem.id}
                  variants={item}
                  className="flex-shrink-0 w-[280px] snap-start bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={menuItem.image}
                      alt={menuItem.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 text-right">
                    <span className="inline-block px-2 py-0.5 bg-[#f97316]/10 text-[#f97316] text-xs rounded-full mb-2">
                      {menuItem.category === 'macarona'
                        ? 'المكرونات'
                        : menuItem.category === 'wajbat'
                        ? 'الوجبات'
                        : menuItem.category === 'mashawi'
                        ? 'المشاوي'
                        : menuItem.category === 'tawagen'
                        ? 'الطواجن'
                        : menuItem.category === 'sawani'
                        ? 'الصواني'
                        : menuItem.category === 'dessert'
                        ? 'الديزرت'
                        : menuItem.category === 'sandwiches'
                        ? 'السندوتشات'
                        : menuItem.category === 'crepes'
                        ? 'الكريبات'
                        : 'الإضافات'}
                    </span>
                    <h3 className="font-semibold text-[#1e293b] mb-1">{menuItem.name}</h3>
                    <p className="text-[#f97316] font-bold text-lg">{menuItem.price}ج</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-[#1e3a8a] mb-6">عن فاميليا هاب</h2>
            <p className="text-[#64748b] leading-relaxed text-lg mb-6">
              فاميليا هاب هي وجهتك العائلية الشاملة في قلب شرشيمة. نقدم تجربة فريدة تجمع بين
              المأكولات الشهية، وتعليم السباحة الاحترافي، ومنطقة ترفيهية للأطفال، وقاعة مناسبات
              مجهزة بأحدث التجهيزات. هدفنا هو أن نكون المكان المفضل للعائلات لتقضي أجمل
              الأوقات معاً.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <span className="text-3xl font-bold text-[#f97316]">40+</span>
                <p className="text-sm text-[#64748b] mt-1">صنف متنوع</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-[#f97316]">6</span>
                <p className="text-sm text-[#64748b] mt-1">أيام في الأسبوع</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-[#f97316]">15</span>
                <p className="text-sm text-[#64748b] mt-1">طاولة للحجز</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Google Maps Placeholder */}
      <section className="py-16 bg-[#fefce8]">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-[#1e3a8a] mb-6 text-center">موقعنا</h2>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3418.0!2d31.6!3d30.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDM2JzAwLjAiTiAzMcKwMzYnMDAuMCJF!5e0!3m2!1sen!2seg!4v1"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع فاميليا هاب"
                className="w-full"
              />
            </div>
            <p className="text-center text-[#64748b] mt-4 text-sm">
              طريق ههيا أبو كبير - قرية شرشيمة - بجوار الموقف
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="py-8 bg-[#1e3a8a]">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 text-white"
          >
            <a href="tel:+201010757609" className="flex items-center gap-2 hover:text-[#f97316] transition-colors">
              <Phone className="w-5 h-5" />
              <span dir="ltr">+201010757609</span>
            </a>
            <span className="hidden md:block text-white/40">|</span>
            <span className="flex items-center gap-2 text-white/90 text-center">
              <MapPin className="w-5 h-5 flex-shrink-0" />
              طريق ههيا أبو كبير - قرية شرشيمة - بجوار الموقف
            </span>
            <span className="hidden md:block text-white/40">|</span>
            <a
              href="https://wa.me/201010757609"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 bg-[#f97316] text-white rounded-full font-medium hover:brightness-110 transition-all active:scale-95 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              تواصل معنا
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">فاميليا هاب</h3>
          <p className="text-[#64748b] mb-4">وجهتك العائلية المثالية في قلب شرشيمة</p>
          <p className="text-[#94a3b8] text-sm">
            © 2025 فاميليا هاب. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>
    </motion.div>
  );
}
