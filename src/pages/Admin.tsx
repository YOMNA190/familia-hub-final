import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Save,
  ToggleLeft,
  ToggleRight,
  UtensilsCrossed,
  Grid3X3,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useAdminStore } from '@/store/useAdminStore';
import { categories } from '@/lib/data';

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 },
};

type AdminTab = 'menu' | 'tables';

export default function Admin() {
  const { isAdmin, login, logout } = useStore();
  const { menuItems, updateMenuItem, deleteMenuItem, addMenuItem, toggleTable, isTableAvailable } = useAdminStore();

  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('menu');

  // New item form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState(categories[0].id);
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemPriceSmall, setNewItemPriceSmall] = useState('');
  const [newItemPriceLarge, setNewItemPriceLarge] = useState('');
  const [hasSizes, setHasSizes] = useState(false);

  const handleLogin = () => {
    if (login(password)) {
      setError('');
    } else {
      setError('كلمة المرور غير صحيحة');
    }
  };

  const handleAddItem = () => {
    if (!newItemName.trim() || !newItemPrice.trim()) return;

    const newItem = {
      id: `custom-${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCategory,
      price: hasSizes ? `${newItemPriceLarge} / ${newItemPriceSmall}` : newItemPrice,
      priceSmall: hasSizes ? newItemPriceSmall : undefined,
      priceLarge: hasSizes ? newItemPriceLarge : undefined,
      image: `/images/cat-${newItemCategory}.jpg`,
    };

    addMenuItem(newItem);
    setNewItemName('');
    setNewItemPrice('');
    setNewItemPriceSmall('');
    setNewItemPriceLarge('');
    setHasSizes(false);
    setShowAddForm(false);
  };

  // Login Screen
  if (!isAdmin) {
    return (
      <motion.div {...pageTransition}>
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-[#1e3a8a]" />
              </div>
              <h1 className="text-2xl font-bold text-[#1e3a8a]">لوحة التحكم</h1>
              <p className="text-[#64748b] text-sm mt-1">أدخل كلمة المرور للوصول</p>
            </div>

            <div className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent transition-all text-right"
                placeholder="كلمة المرور"
              />

              {error && (
                <p className="text-red-500 text-sm text-center flex items-center justify-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </p>
              )}

              <button
                onClick={handleLogin}
                className="w-full py-3 bg-[#1e3a8a] text-white rounded-full font-semibold hover:brightness-110 transition-all active:scale-95"
              >
                دخول
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Dashboard
  return (
    <motion.div {...pageTransition}>
      {/* Header */}
      <div className="bg-[#1e3a8a] py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">لوحة التحكم</h1>
              <p className="text-white/70 text-sm mt-1">إدارة المنيو والطاولات</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              خروج
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === 'menu'
                ? 'bg-[#1e3a8a] text-white shadow-md'
                : 'bg-white text-[#64748b] border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            المنيو
          </button>
          <button
            onClick={() => setActiveTab('tables')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === 'tables'
                ? 'bg-[#1e3a8a] text-white shadow-md'
                : 'bg-white text-[#64748b] border border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
            الطاولات
          </button>
        </div>

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div>
            {/* Add Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#f97316] text-white rounded-full font-medium hover:brightness-110 transition-all active:scale-95"
              >
                <Plus className="w-4 h-4" />
                إضافة صنف
              </button>
            </div>

            {/* Add Form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-6"
                >
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="font-bold text-[#1e3a8a] mb-4">صنف جديد</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-[#1e293b] mb-1">
                          الاسم
                        </label>
                        <input
                          type="text"
                          value={newItemName}
                          onChange={(e) => setNewItemName(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                          placeholder="اسم الصنف"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1e293b] mb-1">
                          القسم
                        </label>
                        <select
                          value={newItemCategory}
                          onChange={(e) => setNewItemCategory(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Size Toggle */}
                    <div className="flex items-center gap-3 mb-4">
                      <button
                        onClick={() => setHasSizes(!hasSizes)}
                        className="flex items-center gap-2 text-sm"
                      >
                        {hasSizes ? (
                          <ToggleRight className="w-6 h-6 text-[#f97316]" />
                        ) : (
                          <ToggleLeft className="w-6 h-6 text-[#64748b]" />
                        )}
                        <span className={hasSizes ? 'text-[#f97316] font-medium' : 'text-[#64748b]'}>
                          مقاسات (كبير/صغير)
                        </span>
                      </button>
                    </div>

                    {hasSizes ? (
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-[#1e293b] mb-1">
                            سعر كبير
                          </label>
                          <input
                            type="text"
                            value={newItemPriceLarge}
                            onChange={(e) => setNewItemPriceLarge(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                            placeholder="مثال: 120"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#1e293b] mb-1">
                            سعر صغير
                          </label>
                          <input
                            type="text"
                            value={newItemPriceSmall}
                            onChange={(e) => setNewItemPriceSmall(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                            placeholder="مثال: 90"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-[#1e293b] mb-1">
                          السعر
                        </label>
                        <input
                          type="text"
                          value={newItemPrice}
                          onChange={(e) => setNewItemPrice(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent"
                          placeholder="مثال: 120"
                        />
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={handleAddItem}
                        disabled={!newItemName.trim() || (!hasSizes && !newItemPrice.trim()) || (hasSizes && (!newItemPriceLarge.trim() || !newItemPriceSmall.trim()))}
                        className="flex items-center gap-2 px-5 py-2.5 bg-[#f97316] text-white rounded-full font-medium hover:brightness-110 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Save className="w-4 h-4" />
                        حفظ
                      </button>
                      <button
                        onClick={() => setShowAddForm(false)}
                        className="px-5 py-2.5 bg-gray-100 text-[#64748b] rounded-full font-medium hover:bg-gray-200 transition-all"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Menu Items Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="px-4 py-3 text-right text-sm font-semibold text-[#1e293b]">الصنف</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-[#1e293b]">القسم</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-[#1e293b]">السعر</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-[#1e293b]">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map((menuItem) => {
                      const catName = categories.find((c) => c.id === menuItem.category)?.name || menuItem.category;
                      return (
                        <tr
                          key={menuItem.id}
                          className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${
                            menuItem.badge === 'غير متاح' ? 'opacity-50' : ''
                          }`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={menuItem.image}
                                alt={menuItem.name}
                                className="w-10 h-10 rounded-lg object-cover"
                              />
                              <span className="font-medium text-[#1e293b]">{menuItem.name}</span>
                              {menuItem.badge && (
                                <span className="px-2 py-0.5 bg-red-100 text-red-500 text-xs rounded-full">
                                  {menuItem.badge}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-[#64748b]">{catName}</td>
                          <td className="px-4 py-3 text-sm font-semibold text-[#f97316]">
                            {menuItem.price}ج
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => {
                                  const newName = prompt('تعديل الاسم:', menuItem.name);
                                  if (newName) updateMenuItem(menuItem.id, { name: newName });
                                }}
                                className="p-1.5 text-[#3b82f6] hover:bg-blue-50 rounded-lg transition-colors"
                                title="تعديل"
                              >
                                <Save className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  const newPrice = prompt('تعديل السعر:', menuItem.price);
                                  if (newPrice) updateMenuItem(menuItem.id, { price: newPrice });
                                }}
                                className="p-1.5 text-[#f97316] hover:bg-orange-50 rounded-lg transition-colors"
                                title="تعديل السعر"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 10c2.76 0 5.33-1.34 7-3.5C18.33 11.34 15.76 10 13 10h-2c-2.76 0-5.33 1.34-7 3.5C5.67 14.66 8.24 16 11 16h2z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm('هل أنت متأكد من حذف هذا الصنف؟')) {
                                    deleteMenuItem(menuItem.id);
                                  }
                                }}
                                className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tables Tab */}
        {activeTab === 'tables' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#1e3a8a]">إدارة الطاولات</h2>
              <div className="flex items-center gap-4 text-sm text-[#64748b]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  متاح
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  مشغول
                </span>
              </div>
            </div>

            <div className="grid grid-cols-5 md:grid-cols-5 gap-3">
              {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
                const available = isTableAvailable(num);
                return (
                  <motion.button
                    key={num}
                    onClick={() => toggleTable(num)}
                    whileTap={{ scale: 0.95 }}
                    className={`aspect-square rounded-xl font-bold text-xl transition-all flex flex-col items-center justify-center gap-1 ${
                      available
                        ? 'bg-green-50 border-2 border-green-500 text-green-700 hover:bg-green-100'
                        : 'bg-red-50 border-2 border-red-400 text-red-500 hover:bg-red-100'
                    }`}
                  >
                    <span>{num}</span>
                    <span className="text-[10px] font-normal">
                      {available ? 'متاح' : 'مشغول'}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <p className="text-sm text-[#64748b] text-center mt-6">
              اضغط على أي طاولة لتغيير حالتها بين متاح ومشغول
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
