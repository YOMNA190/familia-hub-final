import { motion } from 'framer-motion';
import { Clock, Users, Info, Check, Star } from 'lucide-react';
import { academyData } from '@/lib/data';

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

export default function Academy() {
  return (
    <motion.div {...pageTransition}>
      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-[#1e3a8a] to-[#1e3a8a]/80 py-16 md:py-20 overflow-hidden">
        {/* Wave SVG */}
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
              أكاديمية السباحة
            </h1>
            <p className="text-xl text-white/80">
              تعلم السباحة باحترافية مع مدربين متخصصين
            </p>
          </motion.div>
        </div>
      </div>

      {/* Academy Image */}
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src="/images/academy.jpg"
            alt="أكاديمية السباحة"
            className="w-full h-64 md:h-80 object-cover"
          />
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Schedule Section */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-6 text-center">
            المواعيد
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {academyData.schedule.map((group, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: group.color }}
                  />
                  <h3 className="text-lg font-bold text-[#1e3a8a]">{group.days}</h3>
                </div>
                <div className="space-y-3">
                  {group.sessions.map((session, sIndex) => (
                    <div
                      key={sIndex}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl"
                    >
                      <Clock className="w-5 h-5 text-[#3b82f6] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-[#f97316] text-lg">{session.time}</p>
                        <p className="text-sm text-[#64748b]">{session.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pricing Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-[#1e3a8a] mb-6 text-center">
            الأسعار
          </h2>
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {academyData.pricing.map((tier, index) => (
                <div
                  key={index}
                  className={`relative text-center p-6 rounded-xl ${
                    tier.popular ? 'bg-[#fff7ed] border-2 border-[#f97316]/20' : 'bg-gray-50'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#f97316] text-white text-xs font-bold rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      الأكثر شيوعاً
                    </span>
                  )}
                  <Users className="w-8 h-8 text-[#3b82f6] mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-[#1e3a8a] mb-1">{tier.name}</h3>
                  <p className="text-sm text-[#64748b] mb-3">{tier.age}</p>
                  <p
                    className={`text-3xl font-bold mb-4 ${
                      tier.popular ? 'text-[#f97316]' : 'text-[#1e3a8a]'
                    }`}
                  >
                    {tier.price}ج
                    <span className="text-sm font-normal text-[#64748b]">/شهر</span>
                  </p>
                  <a
                    href={`https://wa.me/201010757609?text=${encodeURIComponent(
                      `استفسار عن أكاديمية السباحة - ${tier.name} (${tier.age})`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 bg-[#1e3a8a] text-white rounded-full font-medium hover:brightness-110 transition-all active:scale-95 text-sm"
                  >
                    احجز الآن
                  </a>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Special Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#fff7ed] rounded-xl p-4 border border-[#f97316]/20 text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 text-[#1e293b]">
            <Info className="w-5 h-5 text-[#f97316]" />
            <span className="font-medium">{academyData.note}</span>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            'مدربين محترفين',
            'مياه دافئة',
            'جميع الأعمار',
            'معدات حديثة',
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
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href={`https://wa.me/201010757609?text=${encodeURIComponent('استفسار عن أكاديمية السباحة')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:brightness-110 transition-all active:scale-95 shadow-lg"
          >
            تواصل معنا للحجز
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}
