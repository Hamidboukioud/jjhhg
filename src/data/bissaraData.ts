import heroBissaraPourImg from '../assets/images/hero_bissara_pour_1796306877274.jpg';
import mosinaTransparentImg from '../assets/images/mosina_transparent.png';
import storyMoroccanKitchenImg from '../assets/images/story_moroccan_kitchen_1796306879724.jpg';
import menuBissaraClassicImg from '../assets/images/menu_bissara_classic_1796306879884.jpg';
import menuBissaraSpicyImg from '../assets/images/menu_bissara_spicy_1796306879557.jpg';
import menuKhobzBreadImg from '../assets/images/menu_khobz_bread_1796306879689.jpg';
import menuMoroccanAtayImg from '../assets/images/menu_moroccan_atay_1796306881160.jpg';

export const BISSARA_ASSETS = {
  heroPour: heroBissaraPourImg,
  mosinaTransparent: mosinaTransparentImg,
  storyKitchen: storyMoroccanKitchenImg,
  menuClassic: menuBissaraClassicImg,
  menuSpicy: menuBissaraSpicyImg,
  menuKhobz: menuKhobzBreadImg,
  menuAtay: menuMoroccanAtayImg,
} as const;

/**
 * Editable restaurant contact & WhatsApp configuration.
 * Replace with your actual WhatsApp number (country code + number without '+' or spaces).
 */
export const RESTAURANT_CONFIG = {
  brandLatin: 'BISSARA',
  tagline: 'البصارة... بنّة زمان!',
  secondarySlogan: 'سخونة، بلدية، وعلى أصولها!',
  footerSlogan: 'البصارة ديالنا... كترد الروح!',
  whatsappPhonePlaceholder: '212600000000',
  phoneDisplayPlaceholder: '+212 600-000000 (رقم تجريبي قابل للتعديل)',
  addressPlaceholder: 'عنوان المطعم (نموذج تجريبي — مثال: زنقة الصناعة التقليدية، الحي العتيق)',
  openingHours: 'يومياً من 07:00 صباحاً إلى 23:00 ليلاً',
  mapsPlaceholderLabel: 'خريطة الموقع التفاعلية — أضف إحداثيات مطعمك هنا لاحقاً',
} as const;

export type MenuCategory = 'الكل' | 'البصارة' | 'الإضافات والمشروبات';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'الكل'>;
  description: string;
  /** Editable price in Moroccan Dirhams (DH) */
  priceDh: number;
  servingNote: string;
  image: string;
  imageCropClass?: string;
}

/**
 * Editable menu prices & items — update `priceDh` anytime.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'bissara-foul-beldi',
    name: 'بصارة بالفول البلدي',
    category: 'البصارة',
    description:
      'فول بلدي مطحون على نار هادية فالطين، سخونة وخاثرة كيما كتحضرها مي الكبيرة.',
    priceDh: 15,
    servingNote: 'جبانية متوسطة · ساخنة مباشرة من الطنجية',
    image: menuBissaraClassicImg,
  },
  {
    id: 'bissara-zeit-beldiya',
    name: 'بصارة بالزيت البلدية',
    category: 'البصارة',
    description:
      'غرقانة فزيت الزيتون البكر العصر الأول، بنّة خضرا أصيلة كتشهي من أول رشفة.',
    priceDh: 18,
    servingNote: 'إضافة مضاعفة من زيت الزيتون البكر',
    image: storyMoroccanKitchenImg,
    imageCropClass: 'object-[56%_68%]',
  },
  {
    id: 'bissara-kammoun',
    name: 'بصارة بالكمون',
    category: 'البصارة',
    description:
      'معطرة بالكمون البلدي المطحون طري فالـمهراز النحاسي، ريحتها كتسبقها قبل ما توصل.',
    priceDh: 16,
    servingNote: 'كمون بلدي محمر وملح طبيعي',
    image: menuBissaraClassicImg,
    imageCropClass: 'object-[42%_38%]',
  },
  {
    id: 'bissara-harissa',
    name: 'بصارة بالهريسة',
    category: 'البصارة',
    description:
      'لعشاق الحار المغربي الحر: دويرة ديال الهريسة الدار وفلفل أحمر مدقوق كيدفي القلب.',
    priceDh: 17,
    servingNote: 'حرارة متوازنة · هريسة الدار',
    image: menuBissaraSpicyImg,
  },
  {
    id: 'bissara-kbira',
    name: 'بصارة كبيرة',
    category: 'البصارة',
    description:
      'جبانية تقليدية كبيرة عامرة للفطور المشترك ولا لجوع نص النهار، مشبعة وكتبرد الخاطر.',
    priceDh: 24,
    servingNote: 'حجم كبير XL · كافية لشخصين أو عشاق الشبع',
    image: menuBissaraSpicyImg,
    imageCropClass: 'object-[50%_55%]',
  },
  {
    id: 'bissara-sghira',
    name: 'بصارة صغيرة',
    category: 'البصارة',
    description:
      'زلافة خفيفة وظريفة بنص الحجم، مثالية لتصبيرة سخونة فالسريع ولا مع الفطور.',
    priceDh: 12,
    servingNote: 'حجم فردي خفيف مع خويط زيت بلدية',
    image: storyMoroccanKitchenImg,
    imageCropClass: 'object-[48%_74%]',
  },
  {
    id: 'khobz-maghribi',
    name: 'خبز مغربي',
    category: 'الإضافات والمشروبات',
    description:
      'خبز الدار طري ومقرمش بالسميدة والزنجلان، خارج سخون من الفران للتغماس على أصولو.',
    priceDh: 4,
    servingNote: 'خبزة كاملة دافية بالزنجلان',
    image: menuKhobzBreadImg,
  },
  {
    id: 'atay-maghribi',
    name: 'أتاي مغربي',
    category: 'الإضافات والمشروبات',
    description:
      'كاس أو براد ديال أتاي مشحر بالنعناع الطري وبرزة بيضا كتسالي بيها الأكلة كيف العادة.',
    priceDh: 10,
    servingNote: 'نعناع فريش · سكر على الطلب',
    image: menuMoroccanAtayImg,
  },
];

export interface StoryHighlight {
  step: string;
  title: string;
  detail: string;
}

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    step: '01',
    title: 'الفول البلدي المنتقى',
    detail:
      'كنبداو بفول جاف من مزارع بلدية، يتنقى باليد ويتغسل بالماء الدافي باش يعطي قوام كريمي طبيعي بلا إضافات.',
  },
  {
    step: '02',
    title: 'تطياب فالطين على نار مهيلة',
    detail:
      'الطنجرة الفخارية كتحافظ على البخار والرطوبة، وكتخلي البصارة تذوب بشوية مع فصوص الثوم وزيت العود.',
  },
  {
    step: '03',
    title: 'الجبانية وزيت الزيتون البكر',
    detail:
      'كتتصب سخونة فالجبانية الترابية مع خيط سخي من زيت الزيتون المغربي ورشة كمون بلدي طري... حتى آخر قطرة.',
  },
];

export interface WhyFeature {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'flame' | 'leaf' | 'clock' | 'shield';
}

export const WHY_CHOOSE_ITEMS: WhyFeature[] = [
  {
    id: 'taste',
    title: 'مذاق بلدي أصيل',
    subtitle: 'وصفة موروثة كترجعك لريحة الدار الكبيرة والجبانية السخونة كل صباح.',
    iconName: 'flame',
  },
  {
    id: 'fresh',
    title: 'مكونات طازجة',
    subtitle: 'فول بلدي منتقى، ثوم طري، كمون مدقوق فنهارو، وزيت زيتون عصر أول.',
    iconName: 'leaf',
  },
  {
    id: 'daily',
    title: 'تحضير يومي',
    subtitle: 'كنطيبو طنجرة جديدة كل صباح قبل الفجر باش توصلك البصارة ديما طرية وسخونة.',
    iconName: 'clock',
  },
  {
    id: 'hygiene',
    title: 'جودة ونظافة',
    subtitle: 'معايير نظافة صارمة فالتحضير والتغليف الحراري مع احترام التقاليد الفخارية.',
    iconName: 'shield',
  },
];

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  dishOrdered: string;
  comment: string;
  isExample: true;
}

/**
 * Editable sample testimonials clearly labeled as examples for template customization.
 */
export const SAMPLE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'يوسف العلوي',
    city: 'مثال: فاس',
    rating: 5,
    dishOrdered: 'بصارة بالزيت البلدية',
    comment:
      'بصراحة ضحكتني الصورة فالأول، ومن بعد فاش جربت الجبانية حسيت بريحة بصارة جدة فالشتاء. القوام تقيل وزيت العود حر!',
    isExample: true,
  },
  {
    id: 'rev-2',
    author: 'فاطمة الزهراء بناني',
    city: 'مثال: الدار البيضاء',
    rating: 5,
    dishOrdered: 'بصارة بالهريسة + خبز مغربي',
    comment:
      'جاتني سخونة بزاف والخبز مقرمش كيما كيتمنّى الخاطر. الهريسة حارة على حقها وطريقها بلا ما تغطي على بنة الفول.',
    isExample: true,
  },
  {
    id: 'rev-3',
    author: 'حمزة التازي',
    city: 'مثال: طنجة',
    rating: 5,
    dishOrdered: 'بصارة كبيرة + أتاي مغربي',
    comment:
      'أحسن فطور فالبرد! الجبانية الكبيرة عامرة مزيان، والكمون باين طحنتوه جديد. كاس أتاي فالتالي كمل الأمسية.',
    isExample: true,
  },
  {
    id: 'rev-4',
    author: 'سلمى القادري',
    city: 'مثال: الرباط',
    rating: 5,
    dishOrdered: 'بصارة بالفول البلدي',
    comment:
      'طلبنا للخدمة فالصباح عبر واتساب فدقيقة، التغليف نقي وما تهرقات حتى نقطة. رجعتوني للدار ديال الواليدة!',
    isExample: true,
  },
];
