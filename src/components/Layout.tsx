import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  UtensilsCrossed,
  ShoppingCart,
  Waves,
  Gamepad2,
  Shield,
  Droplets,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { useStore } from '@/store/useStore';

const navItems = [
  { path: '/', label: 'الرئيسية', icon: Home },
  { path: '/menu', label: 'المنيو', icon: UtensilsCrossed },
  { path: '/order', label: 'الطلب', icon: ShoppingCart },
  { path: '/academy', label: 'الأكاديمية', icon: Waves },
  { path: '/entertainment', label: 'الترفيه', icon: Gamepad2 },
  { path: '/admin', label: 'الإدارة', icon: Shield },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme, totalItems } = useStore();

  const isAquaPage = location.pathname === '/academy' || location.pathname === '/entertainment';

  useEffect(() => {
    if (isAquaPage) {
      document.documentElement.style.setProperty('--primary', '217 91% 60%');
      document.documentElement.style.setProperty('--accent', '217 91% 60%');
      document.documentElement.style.setProperty('--background', '199 89% 97%');
    } else {
      document.documentElement.style.setProperty('--primary', '224 76% 33%');
      document.documentElement.style.setProperty('--accent', '25 95% 53%');
      document.documentElement.style.setProperty('--background', '54 100% 95%');
    }
  }, [isAquaPage, theme]);

  const showBack = location.pathname !== '/';

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#1e3a8a] shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Right side - Logo & Back */}
          <div className="flex items-center gap-3">
            {showBack && (
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
            <Link to="/" className="text-white font-bold text-xl flex items-center gap-2">
              فاميليا هاب
            </Link>
          </div>

          {/* Left side - Nav Icons (Desktop) + Theme Toggle */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
              title="تبديل الثيم"
            >
              <Droplets className="w-5 h-5" style={{ color: isAquaPage ? '#60a5fa' : '#f97316' }} />
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                      isActive ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                    title={item.label}
                  >
                    <Icon className="w-5 h-5" />
                    {item.path === '/order' && totalItems() > 0 && (
                      <span className="absolute -top-1 -left-1 w-5 h-5 bg-[#f97316] text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {totalItems()}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* WhatsApp FAB */}
      <motion.a
        href="https://wa.me/201010757609"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-8 left-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>

      {/* Phone FAB */}
      <motion.a
        href="tel:+201010757609"
        className="fixed bottom-24 md:bottom-8 right-6 z-50 w-12 h-12 bg-[#1e3a8a] rounded-full flex items-center justify-center shadow-lg md:hidden"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Phone className="w-5 h-5 text-white" />
      </motion.a>

      {/* Bottom Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 5).map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                  isActive ? 'text-[#1e3a8a]' : 'text-gray-400'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.path === '/order' && totalItems() > 0 && (
                    <span className="absolute -top-2 -left-2 w-4 h-4 bg-[#f97316] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                      {totalItems()}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile nav spacer */}
      <div className="md:hidden h-16" />
    </div>
  );
}
