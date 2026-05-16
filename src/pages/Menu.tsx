import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import { menuItems, categories } from '@/lib/data';
import { useStore } from '@/store/useStore';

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
    transition: { staggerChildren: 0.05 },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('macarona');
  const { addItem, items } = useStore();
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);
  const activeCatName = categories.find((c) => c.id === activeCategory)?.name || '';

  const handleAddToCart = (menuItem: (typeof menuItems)[0], size: string, price: number) => {
    addItem({
      id: menuItem.id,
      name: menuItem.name,
      price,
      size,
      category: menuItem.category,
    });
    const key = `${menuItem.id}-${size}`;
    setAddedIds((prev) => new Set(prev).add(key));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    }, 1500);
  };

  const isInCart = (itemId: string, size: string) => {
    return items.some((i) => i.id === itemId && i.size === size);
  };

  return (
    <motion.div {...pageTransition}>
      {/* Page Header */}
      <div className="bg-[#1e3a8a] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white text-center"
          >
            قائمتنا
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-center mt-2"
          >
            اكتشف تشكيلتنا الواسعة من الأصناف الشهية
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-x-auto scrollbar-hide -mx-4 px-4 mb-8"
        >
          <div className="flex gap-2 min-w-max pb-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = menuItems.filter((m) => m.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#1e3a8a] text-white shadow-lg'
                      : 'bg-white text-[#64748b] border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`mr-2 text-xs px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-[#64748b]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Category Title */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#1e3a8a]">{activeCatName}</h2>
          <span className="text-[#64748b] text-sm">
            {filteredItems.length} صنف
          </span>
        </div>

        {/* Menu Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          key={activeCategory}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredItems.map((menuItem) => (
            <motion.div
              key={menuItem.id}
              variants={itemAnim}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={menuItem.image}
                  alt={menuItem.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {menuItem.badge && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
                    {menuItem.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-[#1e293b] text-lg mb-2">{menuItem.name}</h3>

                {/* Price & Add Button */}
                <div className="flex items-center justify-between">
                  <div>
                    {menuItem.priceSmall && menuItem.priceLarge ? (
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <span className="text-[#f97316] font-bold text-lg">
                            {menuItem.priceLarge}ج
                          </span>
                          <span className="block text-[10px] text-[#64748b]">كبير</span>
                        </div>
                        <span className="text-gray-300">/</span>
                        <div className="text-center">
                          <span className="text-[#f97316] font-bold text-lg">
                            {menuItem.priceSmall}ج
                          </span>
                          <span className="block text-[10px] text-[#64748b]">صغير</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[#f97316] font-bold text-xl">{menuItem.price}ج</span>
                    )}
                  </div>
                </div>

                {/* Size Buttons */}
                <div className="flex gap-2 mt-3">
                  {menuItem.priceLarge ? (
                    <>
                      <button
                        onClick={() =>
                          handleAddToCart(menuItem, 'كبير', parseInt(menuItem.priceLarge || '0'))
                        }
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all active:scale-95 ${
                          isInCart(menuItem.id, 'كبير') || addedIds.has(`${menuItem.id}-كبير`)
                            ? 'bg-green-500 text-white'
                            : 'bg-[#f97316] text-white hover:brightness-110'
                        }`}
                      >
                        {addedIds.has(`${menuItem.id}-كبير`) || isInCart(menuItem.id, 'كبير') ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                        كبير
                      </button>
                      <button
                        onClick={() =>
                          handleAddToCart(menuItem, 'صغير', parseInt(menuItem.priceSmall || '0'))
                        }
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all active:scale-95 ${
                          isInCart(menuItem.id, 'صغير') || addedIds.has(`${menuItem.id}-صغير`)
                            ? 'bg-green-500 text-white'
                            : 'bg-[#1e3a8a] text-white hover:brightness-110'
                        }`}
                      >
                        {addedIds.has(`${menuItem.id}-صغير`) || isInCart(menuItem.id, 'صغير') ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                        صغير
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() =>
                        handleAddToCart(menuItem, 'واحد', parseInt(menuItem.price))
                      }
                      className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-all active:scale-95 ${
                        isInCart(menuItem.id, 'واحد') || addedIds.has(`${menuItem.id}-واحد`)
                          ? 'bg-green-500 text-white'
                          : 'bg-[#f97316] text-white hover:brightness-110'
                      }`}
                    >
                      {addedIds.has(`${menuItem.id}-واحد`) || isInCart(menuItem.id, 'واحد') ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                      إضافة للسلة
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
