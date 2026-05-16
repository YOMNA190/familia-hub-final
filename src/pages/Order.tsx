import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sofa,
  ShoppingBag,
  Truck,
  Plus,
  Minus,
  Trash2,
  X,
  Send,
  ChevronLeft,
  UtensilsCrossed,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useAdminStore } from '@/store/useAdminStore';
import { contactData } from '@/lib/data';

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 },
};

type OrderType = 'indoor' | 'takeaway' | 'delivery';

const orderTypes: { id: OrderType; label: string; icon: typeof Sofa; description: string }[] = [
  { id: 'indoor', label: 'صالة داخلية', icon: Sofa, description: 'تناول طعامك في أجواء مريحة داخل الصالة' },
  { id: 'takeaway', label: 'تيك أواي', icon: ShoppingBag, description: 'اطلب وأحصل على طلبك للذهاب' },
  { id: 'delivery', label: 'دليفري', icon: Truck, description: 'نوصل طلبك لباب بيتك' },
];

export default function Order() {
  const {
    orderType,
    selectedTable,
    setOrderType,
    setSelectedTable,
    items,
    updateQuantity,
    removeItem,
    totalItems,
    totalPrice,
  } = useStore();
  const { isTableAvailable } = useAdminStore();

  const [showCheckout, setShowCheckout] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  const handleSendOrder = () => {
    if (!customerName.trim() || !customerPhone.trim()) return;
    if (orderType === 'delivery' && !customerAddress.trim()) return;

    const orderTypeLabel =
      orderType === 'indoor'
        ? `صالة - طاولة رقم ${selectedTable}`
        : orderType === 'takeaway'
        ? 'تيك أواي'
        : 'دليفري';

    const itemsList = items
      .map(
        (item) =>
          `• ${item.name} x${item.quantity} (${item.size}) - ${item.price * item.quantity}ج`
      )
      .join('\n');

    const message = `طلب جديد - فاميليا 🛒
نوع الطلب: ${orderTypeLabel}
الطلبات:
${itemsList}
الإجمالي: ${totalPrice()}ج

بيانات العميل:
الاسم: ${customerName}
التليفون: ${customerPhone}${orderType === 'delivery' ? `\nالعنوان: ${customerAddress}` : ''}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${contactData.whatsapp}?text=${encodedMessage}`, '_blank');
    setOrderSent(true);
  };

  const canProceed = orderType && (orderType !== 'indoor' || selectedTable !== null);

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
            طلب جديد
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-center mt-2"
          >
            اختر نوع الطلب وابدأ بإضافة الأصناف
          </motion.p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 pb-32">
        {/* Step 1: Order Type */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-lg font-bold text-[#1e3a8a] mb-4">نوع الطلب</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {orderTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = orderType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setOrderType(type.id)}
                  className={`p-5 rounded-2xl border-2 text-right transition-all duration-300 ${
                    isSelected
                      ? 'border-[#f97316] bg-[#f97316]/5 shadow-glow'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 mb-3 ${isSelected ? 'text-[#f97316]' : 'text-[#64748b]'}`}
                  />
                  <h3 className={`font-bold mb-1 ${isSelected ? 'text-[#f97316]' : 'text-[#1e293b]'}`}>
                    {type.label}
                  </h3>
                  <p className="text-sm text-[#64748b]">{type.description}</p>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Step 2: Table Selection */}
        <AnimatePresence>
          {orderType === 'indoor' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <h2 className="text-lg font-bold text-[#1e3a8a] mb-4">اختر الطاولة</h2>
              <div className="grid grid-cols-5 gap-3">
                {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
                  const available = isTableAvailable(num);
                  const isSelected = selectedTable === num;
                  return (
                    <button
                      key={num}
                      onClick={() => available && setSelectedTable(num)}
                      disabled={!available}
                      className={`aspect-square rounded-xl font-bold text-lg transition-all active:scale-95 ${
                        isSelected
                          ? 'bg-green-500 text-white shadow-md'
                          : available
                          ? 'bg-white border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white'
                          : 'bg-gray-100 border-2 border-gray-200 text-gray-400 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
              {/* Legend */}
              <div className="flex items-center gap-6 mt-4 text-sm text-[#64748b]">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  متاح
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  محدد
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gray-300" />
                  غير متاح
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Browse Menu Link */}
        {items.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center py-12"
          >
            <UtensilsCrossed className="w-16 h-16 text-[#cbd5e1] mx-auto mb-4" />
            <p className="text-[#64748b] mb-4">ابدأ بإضافة أصناف من المنيو</p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#f97316] text-white rounded-full font-semibold hover:brightness-110 transition-all active:scale-95"
            >
              تصفح المنيو
              <ChevronLeft className="w-5 h-5" />
            </Link>
          </motion.div>
        )}

        {/* Cart Items */}
        {items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8"
          >
            <h2 className="text-lg font-bold text-[#1e3a8a] mb-4">السلة</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#1e293b]">{item.name}</h4>
                    <span className="text-sm text-[#64748b]">{item.size}</span>
                  </div>
                  <span className="text-[#f97316] font-bold">{item.price * item.quantity}ج</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-[#64748b] hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#f97316] text-white hover:brightness-110 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id, item.size)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Cart Bar */}
      <AnimatePresence>
        {items.length > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-16 md:bottom-0 left-0 right-0 z-30 bg-white shadow-lg border-t border-gray-200"
          >
            <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
              <div>
                <span className="text-sm text-[#64748b]">
                  {totalItems()} عنصر
                </span>
                <p className="text-xl font-bold text-[#f97316]">
                  الإجمالي: {totalPrice()}ج
                </p>
              </div>
              <button
                onClick={() => setShowCheckout(true)}
                disabled={!canProceed}
                className={`px-6 py-3 rounded-full font-semibold transition-all active:scale-95 ${
                  canProceed
                    ? 'bg-[#f97316] text-white hover:brightness-110 shadow-md'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                إتمام الطلب
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[rgba(30,58,138,0.6)]"
            onClick={() => !orderSent && setShowCheckout(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              {!orderSent ? (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-[#1e3a8a]">إتمام الطلب</h2>
                    <button
                      onClick={() => setShowCheckout(false)}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <X className="w-5 h-5 text-[#64748b]" />
                    </button>
                  </div>

                  {/* Order Summary */}
                  <div className="p-4 bg-gray-50">
                    <p className="text-sm text-[#64748b] mb-2">
                      نوع الطلب:{' '}
                      <span className="font-semibold text-[#1e293b]">
                        {orderType === 'indoor'
                          ? `صالة داخلية - طاولة ${selectedTable}`
                          : orderType === 'takeaway'
                          ? 'تيك أواي'
                          : 'دليفري'}
                      </span>
                    </p>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={`${item.id}-${item.size}`} className="flex justify-between text-sm">
                          <span>
                            {item.name} x{item.quantity} ({item.size})
                          </span>
                          <span className="font-semibold">{item.price * item.quantity}ج</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between font-bold text-lg">
                      <span>الإجمالي</span>
                      <span className="text-[#f97316]">{totalPrice()}ج</span>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1e293b] mb-1">الاسم *</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent transition-all"
                        placeholder="أدخل اسمك"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1e293b] mb-1">
                        رقم التليفون *
                      </label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent transition-all"
                        placeholder="01xxxxxxxxx"
                        dir="ltr"
                      />
                    </div>
                    {orderType === 'delivery' && (
                      <div>
                        <label className="block text-sm font-medium text-[#1e293b] mb-1">
                          العنوان *
                        </label>
                        <textarea
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent transition-all resize-none"
                          rows={3}
                          placeholder="أدخل عنوان التوصيل"
                        />
                      </div>
                    )}

                    {/* WhatsApp Button */}
                    <button
                      onClick={handleSendOrder}
                      disabled={
                        !customerName.trim() ||
                        !customerPhone.trim() ||
                        (orderType === 'delivery' && !customerAddress.trim())
                      }
                      className={`w-full py-4 rounded-full font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-95 ${
                        customerName.trim() &&
                        customerPhone.trim() &&
                        (orderType !== 'delivery' || customerAddress.trim())
                          ? 'bg-[#25D366] hover:brightness-110 shadow-lg'
                          : 'bg-gray-300 cursor-not-allowed'
                      }`}
                    >
                      <Send className="w-5 h-5" />
                      إرسال الطلب عبر واتساب
                    </button>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-500" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1e3a8a] mb-2">تم إرسال طلبك!</h2>
                  <p className="text-[#64748b] mb-4">
                    سيتم توجيهك لواتساب لإكمال الطلب
                  </p>
                  <button
                    onClick={() => {
                      setShowCheckout(false);
                      setOrderSent(false);
                      useStore.getState().clearCart();
                      setCustomerName('');
                      setCustomerPhone('');
                      setCustomerAddress('');
                      setOrderType(null);
                      setSelectedTable(null);
                    }}
                    className="px-6 py-3 bg-[#1e3a8a] text-white rounded-full font-semibold hover:brightness-110 transition-all"
                  >
                    طلب جديد
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
