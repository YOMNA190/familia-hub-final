export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  priceSmall?: string;
  priceLarge?: string;
  image: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export const categories: Category[] = [
  { id: 'macarona', name: 'المكرونات', image: '/images/cat-macarona.jpg' },
  { id: 'wajbat', name: 'الوجبات', image: '/images/cat-wajbat.jpg' },
  { id: 'mashawi', name: 'المشاوي', image: '/images/cat-mashawi.jpg' },
  { id: 'tawagen', name: 'الطواجن', image: '/images/cat-tawagen.jpg' },
  { id: 'sawani', name: 'الصواني', image: '/images/cat-sawani.jpg' },
  { id: 'dessert', name: 'الديزرت', image: '/images/cat-dessert.jpg' },
  { id: 'sandwiches', name: 'السندوتشات', image: '/images/cat-sandwiches.jpg' },
  { id: 'crepes', name: 'الكريبات', image: '/images/cat-crepes.jpg' },
  { id: 'addons', name: 'الإضافات', image: '/images/cat-addons.jpg' },
];

export const menuItems: MenuItem[] = [
  // المكرونات
  { id: 'm1', name: 'مكرونة كبدة', category: 'macarona', price: '120 / 90', priceLarge: '120', priceSmall: '90', image: '/images/cat-macarona.jpg' },
  { id: 'm2', name: 'مكرونة سجق', category: 'macarona', price: '120 / 90', priceLarge: '120', priceSmall: '90', image: '/images/cat-macarona.jpg' },
  { id: 'm3', name: 'مكرونة لحمة', category: 'macarona', price: '120 / 90', priceLarge: '120', priceSmall: '90', image: '/images/cat-macarona.jpg' },
  { id: 'm4', name: 'مكرونة نجرسكو', category: 'macarona', price: '120 / 90', priceLarge: '120', priceSmall: '90', image: '/images/cat-macarona.jpg' },
  { id: 'm5', name: 'مكرونة بشاميل', category: 'macarona', price: '120 / 90', priceLarge: '120', priceSmall: '90', image: '/images/cat-macarona.jpg' },
  // الوجبات
  { id: 'w1', name: 'كابتن مهران', category: 'wajbat', price: '120', image: '/images/cat-wajbat.jpg' },
  { id: 'w2', name: 'نصف فرخة + كفتة', category: 'wajbat', price: '150', image: '/images/cat-wajbat.jpg' },
  { id: 'w3', name: 'نصف كفتة', category: 'wajbat', price: '150', image: '/images/cat-wajbat.jpg' },
  { id: 'w4', name: 'فرخة مشوية', category: 'wajbat', price: '300', image: '/images/cat-wajbat.jpg' },
  // المشاوي
  { id: 'g1', name: 'ممبار', category: 'mashawi', price: '300', image: '/images/cat-mashawi.jpg' },
  { id: 'g2', name: 'كفتة', category: 'mashawi', price: '600', image: '/images/cat-mashawi.jpg' },
  { id: 'g3', name: 'لحمة', category: 'mashawi', price: '700', image: '/images/cat-mashawi.jpg' },
  // الطواجن
  { id: 't1', name: 'لحمة بالبصل', category: 'tawagen', price: '200', image: '/images/cat-tawagen.jpg' },
  { id: 't2', name: 'لسان', category: 'tawagen', price: '200', image: '/images/cat-tawagen.jpg' },
  { id: 't3', name: 'كوارع', category: 'tawagen', price: '200', image: '/images/cat-tawagen.jpg' },
  { id: 't4', name: 'بامية', category: 'tawagen', price: '225', image: '/images/cat-tawagen.jpg' },
  { id: 't5', name: 'بطاطس', category: 'tawagen', price: '225', image: '/images/cat-tawagen.jpg' },
  { id: 't6', name: 'عكاوي', category: 'tawagen', price: '300', image: '/images/cat-tawagen.jpg' },
  // الصواني
  { id: 's1', name: 'صنية الوحش', category: 'sawani', price: '750', image: '/images/cat-sawani.jpg', badge: 'حجز مسبق' },
  { id: 's2', name: 'صنية الكابلز', category: 'sawani', price: '1500', image: '/images/cat-sawani.jpg', badge: 'حجز مسبق' },
  { id: 's3', name: 'صنية فاميليا', category: 'sawani', price: '3000', image: '/images/cat-sawani.jpg', badge: 'حجز مسبق' },
  // الديزرت
  { id: 'd1', name: 'تشيز كيك', category: 'dessert', price: '50', image: '/images/cat-dessert.jpg' },
  { id: 'd2', name: 'كب كيك', category: 'dessert', price: '40', image: '/images/cat-dessert.jpg' },
  { id: 'd3', name: 'ماتيلدا', category: 'dessert', price: '55', image: '/images/cat-dessert.jpg' },
  { id: 'd4', name: 'رز بلبن بيستاشيو', category: 'dessert', price: '45', image: '/images/cat-dessert.jpg' },
  { id: 'd5', name: 'مانجا', category: 'dessert', price: '40', image: '/images/cat-dessert.jpg' },
  { id: 'd6', name: 'كنافة', category: 'dessert', price: '50', image: '/images/cat-dessert.jpg' },
  { id: 'd7', name: 'نوتيلا', category: 'dessert', price: '55', image: '/images/cat-dessert.jpg' },
  // السندوتشات
  { id: 'sd1', name: 'سجق', category: 'sandwiches', price: '30', image: '/images/cat-sandwiches.jpg' },
  { id: 'sd2', name: 'كبدة', category: 'sandwiches', price: '30', image: '/images/cat-sandwiches.jpg' },
  { id: 'sd3', name: 'كفتة', category: 'sandwiches', price: '30 / 45', priceSmall: '30', priceLarge: '45', image: '/images/cat-sandwiches.jpg' },
  { id: 'sd4', name: 'حواوشي', category: 'sandwiches', price: '30 / 40', priceSmall: '30', priceLarge: '40', image: '/images/cat-sandwiches.jpg' },
  { id: 'sd5', name: 'شاورما فراخ', category: 'sandwiches', price: '50', image: '/images/cat-sandwiches.jpg' },
  { id: 'sd6', name: 'شاورما لحمة', category: 'sandwiches', price: '60', image: '/images/cat-sandwiches.jpg' },
  // الكريبات
  { id: 'c1', name: 'بطاطس', category: 'crepes', price: '35', image: '/images/cat-crepes.jpg' },
  { id: 'c2', name: 'بانيه', category: 'crepes', price: '40 / 60', priceSmall: '40', priceLarge: '60', image: '/images/cat-crepes.jpg' },
  { id: 'c3', name: 'استربس', category: 'crepes', price: '70 / 130', priceSmall: '70', priceLarge: '130', image: '/images/cat-crepes.jpg' },
  { id: 'c4', name: 'شيش', category: 'crepes', price: '90 / 170', priceSmall: '90', priceLarge: '170', image: '/images/cat-crepes.jpg' },
  { id: 'c5', name: 'رول', category: 'crepes', price: '130 / 200', priceSmall: '130', priceLarge: '200', image: '/images/cat-crepes.jpg' },
  // الإضافات
  { id: 'a1', name: 'رز أبيض', category: 'addons', price: '30', image: '/images/cat-addons.jpg' },
  { id: 'a2', name: 'رز بسمتي', category: 'addons', price: '40 / 50', priceSmall: '40', priceLarge: '50', image: '/images/cat-addons.jpg' },
  { id: 'a3', name: 'شوربة', category: 'addons', price: '30', image: '/images/cat-addons.jpg' },
  { id: 'a4', name: 'طحينة', category: 'addons', price: '10', image: '/images/cat-addons.jpg' },
  { id: 'a5', name: 'سلطة', category: 'addons', price: '15', image: '/images/cat-addons.jpg' },
];

export const academyData = {
  schedule: [
    {
      days: 'أحد — ثلاثاء — خميس — سبت',
      sessions: [
        { time: '9:00 ص - 12:00 م', note: 'الفترة الصباحية' },
        { time: '3:00 م - 6:00 م', note: 'الفترة المسائية' },
      ],
      color: '#3b82f6',
    },
    {
      days: 'اثنين — أربعاء',
      sessions: [
        { time: '9:00 ص - 12:00 م', note: 'الفترة الصباحية فقط' },
      ],
      color: '#8b5cf6',
    },
  ],
  pricing: [
    { name: 'البراعم', age: '3 - 7 سنوات', price: '650', popular: true },
    { name: 'الكبار', age: '8 سنوات فما فوق', price: '500', popular: false },
  ],
  note: 'متاح تعليم سيدات وكبار سن',
};

export const entertainmentData = [
  {
    id: 'kids',
    name: 'كيدز أريا',
    description: 'منطقة ألعاب مخصصة للأطفال بأحدث الألعاب الترفيهية في أجواء آمنة وممتعة.',
    price: '40',
    unit: 'ج/ساعة',
    icon: 'Baby',
    color: '#f97316',
    bgColor: '#fff7ed',
  },
  {
    id: 'ps',
    name: 'بلاي ستيشن',
    description: 'استمتع بأحدث ألعاب البلاي ستيشن على شاشات كبيرة مع أصدقائك.',
    price: '30',
    unit: 'ج/ساعة',
    icon: 'Gamepad2',
    color: '#3b82f6',
    bgColor: '#f0f9ff',
  },
];

export const contactData = {
  phone: '+201010757609',
  address: 'طريق ههيا أبو كبير - قرية شرشيمة - بجوار الموقف',
  whatsapp: '201010757609',
};

export const ADMIN_PASSWORD = 'admin123';
