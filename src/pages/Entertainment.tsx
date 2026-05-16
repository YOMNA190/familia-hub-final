import { motion } from 'framer-motion';
import { Baby, Gamepad2, Clock, Check } from 'lucide-react';
import { entertainmentData } from '@/lib/data';

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 },
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Entertainment() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Baby':
        return <Baby className="w-12 h-12" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-12 h-12" />;
      default:
        return <Gamepad2 className="w-12 h-12" />;
    }
  };

  return (
    <motion.div {...pageTransition}>
      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] py-16 md:py-20 overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 right-0 w-full"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60C240 120 480 0 720 60C960 120 1200 0 1440 60V120H0V60Z"
            fill="white"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              الترفيه
            </h1>
            <p className="text-xl text-white/80">
              متعة وترفيه لكل أفراد العائلة
            </p>
          </motion.div>
        </div>
      </div>

      {/* Entertainment Image */}
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src="/images/entertainment.jpg"
            alt="منطقة الترفيه"
            className="w-full h-64 md:h-80 object-cover"
          />
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Entertainment Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          {entertainmentData.map((ent) => (
            <motion.div
              key={ent.id}
              variants={item}
              className="rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow"
              style={{ backgroundColor: ent.bgColor }}
            >
              <div className="mb-4" style={{ color: ent.color }}>
                {getIcon(ent.icon)}
              </div>
              <h2 className="text-2xl font-bold text-[#1e293b] mb-3">{ent.name}</h2>
              <p className="text-[#64748b] leading-relaxed mb-6">{ent.description}</p>

              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5" style={{ color: ent.color }} />
                <span className="text-2xl font-bold" style={{ color: ent.color }}>
                  {ent.price}
                </span>
                <span className="text-[#64748b]">{ent.unit}</span>
              </div>

              <a
                href={`https://wa.me/201010757609?text=${encodeURIComponent(
                  `حجز ${ent.name}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white hover:brightness-110 transition-all active:scale-95"
                style={{ backgroundColor: ent.color }}
              >
                احجز الآن
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-6 text-center">
            لماذا تختارنا؟
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'أجواء آمنة',
              'معدات حديثة',
              'إشراف مخصص',
              'أسعار مميزة',
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-white rounded-xl p-4 text-center shadow-sm"
              >
                <Check className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-sm font-medium text-[#1e293b]">{feature}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-[#7c3aed]/10 to-[#3b82f6]/10 rounded-2xl p-8"
        >
          <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">
            احجز تجربتك الترفيهية الآن
          </h3>
          <p className="text-[#64748b] mb-6">
            تواصل معنا عبر واتساب لحجز منطقة الألعاب أو البلاي ستيشن
          </p>
          <a
            href={`https://wa.me/201010757609?text=${encodeURIComponent('استفسار عن الترفيه')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:brightness-110 transition-all active:scale-95 shadow-lg"
          >
            تواصل عبر واتساب
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}
