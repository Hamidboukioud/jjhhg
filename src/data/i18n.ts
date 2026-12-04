import type { LanguageCode } from '../types/jewelry';

export interface TranslationSchema {
  nav: {
    home: string;
    collections: string;
    jewelry: string;
    ourStory: string;
    search: string;
    account: string;
    wishlist: string;
    bag: string;
  };
  hero: {
    tagline: string;
    subtitle: string;
    exploreCollection: string;
    discoverAur: string;
    scrollIndicator: string;
  };
  collections: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewPieceCount: string;
    exploreLine: string;
  };
  catalog: {
    eyebrow: string;
    heading: string;
    allPieces: string;
    sortLabel: string;
    sortFeatured: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortBestseller: string;
    addToBag: string;
    quickInspect: string;
    inStock: string;
    limitedStock: string;
    newBadge: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
  };
  pdp: {
    backToCatalog: string;
    reference: string;
    selectMetal: string;
    selectSize: string;
    quantity: string;
    addToBag: string;
    saveWishlist: string;
    savedWishlist: string;
    viewStudioPhoto: string;
    view3DInspector: string;
    craftsmanshipTitle: string;
    materialsTitle: string;
    shippingTitle: string;
    shippingBody: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    continueExploring: string;
    promoPlaceholder: string;
    applyPromo: string;
    promoApplied: string;
    promoInvalid: string;
    subtotal: string;
    discount: string;
    shipping: string;
    complimentary: string;
    estimatedTax: string;
    total: string;
    proceedCheckout: string;
  };
  checkout: {
    eyebrow: string;
    heading: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    contactDelivery: string;
    fullName: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    address: string;
    postalCode: string;
    paymentMethod: string;
    stripeLabel: string;
    paypalLabel: string;
    confirmDemoOrder: string;
    orderSummary: string;
    orderConfirmedTitle: string;
    orderConfirmedBody: string;
    viewAccountOrders: string;
    returnStore: string;
  };
  footer: {
    newsletterTitle: string;
    newsletterSubtitle: string;
    newsletterPlaceholder: string;
    subscribe: string;
    subscribed: string;
    invalidEmail: string;
    customerCare: string;
    contactInfo: string;
    shippingReturns: string;
    privacyPolicy: string;
    termsConditions: string;
    followMaison: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  en: {
    nav: {
      home: 'Home',
      collections: 'Collections',
      jewelry: 'Jewelry',
      ourStory: 'Our Story',
      search: 'Search',
      account: 'Account',
      wishlist: 'Wishlist',
      bag: 'Bag',
    },
    hero: {
      tagline: 'TIMELESS ELEGANCE. IN EVERY DETAIL.',
      subtitle: 'Discover exceptional jewelry designed to transcend time.',
      exploreCollection: 'EXPLORE COLLECTION',
      discoverAur: 'DISCOVER AUR',
      scrollIndicator: 'SCROLL TO DISCOVER',
    },
    collections: {
      eyebrow: 'HAUTE JOAILLERIE',
      heading: 'Curated Collections',
      subheading: 'Six architectural chapters sculpted in 18K gold, platinum, and luminous stones.',
      viewPieceCount: 'Creations',
      exploreLine: 'Explore Collection',
    },
    catalog: {
      eyebrow: 'THE COLLECTION',
      heading: 'Signature Creations',
      allPieces: 'All Creations',
      sortLabel: 'Sort by',
      sortFeatured: 'Featured',
      sortNewest: 'New arrivals',
      sortPriceAsc: 'Price low to high',
      sortPriceDesc: 'Price high to low',
      sortBestseller: 'Best sellers',
      addToBag: 'Add to Bag',
      quickInspect: 'View Creation',
      inStock: 'Available for Immediate Dispatch',
      limitedStock: 'Limited Maison Availability',
      newBadge: 'New Creation',
    },
    story: {
      eyebrow: 'THE MAISON',
      heading: 'BEYOND BEAUTY. BEYOND TIME.',
      body: "At AUR, every creation is an expression of elegance, precision and individuality. Discover jewelry designed to celebrate life's most meaningful moments.",
      cta: 'Explore Signature Pieces',
    },
    pdp: {
      backToCatalog: 'Back to Collection',
      reference: 'Reference',
      selectMetal: 'Precious Metal',
      selectSize: 'Size Selection',
      quantity: 'Quantity',
      addToBag: 'Add to Shopping Bag',
      saveWishlist: 'Save to Wishlist',
      savedWishlist: 'Saved in Wishlist',
      viewStudioPhoto: 'Editorial View',
      view3DInspector: '360° Interactive 3D',
      craftsmanshipTitle: 'Proportion & Finish',
      materialsTitle: 'Composition & Specifications',
      shippingTitle: 'Delivery & Atelier Presentation',
      shippingBody:
        'Each creation arrives in a signature AUR presentation box with complimentary insured delivery on qualifying international orders and a 30-day unworn return window.',
    },
    cart: {
      title: 'Shopping Bag',
      emptyTitle: 'Your bag is currently empty.',
      emptySubtitle: 'Explore our curated 18K gold and diamond creations.',
      continueExploring: 'Explore Creations',
      promoPlaceholder: 'Privilege code (e.g. AUR10)',
      applyPromo: 'Apply',
      promoApplied: 'Privilege discount applied',
      promoInvalid: 'Code not recognized',
      subtotal: 'Subtotal',
      discount: 'Privilege Reduction',
      shipping: 'Estimated Shipping',
      complimentary: 'Complimentary',
      estimatedTax: 'Estimated Duties & Tax',
      total: 'Total',
      proceedCheckout: 'Proceed to Checkout',
    },
    checkout: {
      eyebrow: 'PRIVATE CLIENT CHECKOUT',
      heading: 'Complete Your Order',
      demoBannerTitle: 'Demo Checkout Environment',
      demoBannerBody:
        'Payment provider keys (Stripe / PayPal) are not configured in this preview. Submitting creates a local demonstration order record without processing any live payment.',
      contactDelivery: 'Client & Delivery Details',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Telephone Number',
      country: 'Destination Country',
      city: 'City',
      address: 'Street Address & Suite',
      postalCode: 'Postal / ZIP Code',
      paymentMethod: 'Payment Selection',
      stripeLabel: 'Card via Stripe (Requires Live Keys)',
      paypalLabel: 'PayPal Express (Requires Client ID)',
      confirmDemoOrder: 'Place Demonstration Order',
      orderSummary: 'Order Summary',
      orderConfirmedTitle: 'Demonstration Order Recorded',
      orderConfirmedBody: 'No card was charged. Your summary is saved locally in your Account history.',
      viewAccountOrders: 'View Order in Account',
      returnStore: 'Return to Collection',
    },
    footer: {
      newsletterTitle: 'Join the AUR Private List',
      newsletterSubtitle: 'Private previews of new creations and seasonal editions.',
      newsletterPlaceholder: 'Enter your email address',
      subscribe: 'Subscribe',
      subscribed: 'Thank you. Your invitation preference has been noted.',
      invalidEmail: 'Please enter a valid email address.',
      customerCare: 'Customer Care',
      contactInfo: 'Private Client Concierge — concierge@aur-maison.example',
      shippingReturns: 'Shipping & Returns',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms & Conditions',
      followMaison: 'Maison Channels',
      copyright: 'AUR Fine Jewelry. All rights reserved.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      collections: 'Collections',
      jewelry: 'Joaillerie',
      ourStory: 'Notre Histoire',
      search: 'Rechercher',
      account: 'Compte',
      wishlist: 'Favoris',
      bag: 'Panier',
    },
    hero: {
      tagline: 'ÉLÉGANCE INTEMPORELLE. DANS CHAQUE DÉTAIL.',
      subtitle: 'Découvrez des créations d’exception pensées pour traverser le temps.',
      exploreCollection: 'EXPLORER LA COLLECTION',
      discoverAur: 'DÉCOUVRIR AUR',
      scrollIndicator: 'DÉFILER POUR DÉCOUVRIR',
    },
    collections: {
      eyebrow: 'HAUTE JOAILLERIE',
      heading: 'Collections Choisies',
      subheading: 'Six chapitres architecturaux sculptés en or 18 carats, platine et diamants.',
      viewPieceCount: 'Créations',
      exploreLine: 'Explorer la Collection',
    },
    catalog: {
      eyebrow: 'LA COLLECTION',
      heading: 'Créations Signatures',
      allPieces: 'Toutes les Créations',
      sortLabel: 'Trier par',
      sortFeatured: 'Sélection',
      sortNewest: 'Nouveautés',
      sortPriceAsc: 'Prix croissant',
      sortPriceDesc: 'Prix décroissant',
      sortBestseller: 'Pièces phares',
      addToBag: 'Ajouter au Panier',
      quickInspect: 'Découvrir',
      inStock: 'Disponible pour expédition immédiate',
      limitedStock: 'Disponibilité limitée',
      newBadge: 'Nouvelle Création',
    },
    story: {
      eyebrow: 'LA MAISON',
      heading: 'BEYOND BEAUTY. BEYOND TIME.',
      body: 'Chez AUR, chaque création exprime élégance, précision et singularité. Découvrez une joaillerie imaginée pour célébrer les moments les plus précieux.',
      cta: 'Explorer les Pièces Signatures',
    },
    pdp: {
      backToCatalog: 'Retour à la Collection',
      reference: 'Référence',
      selectMetal: 'Métal Précieux',
      selectSize: 'Choix de Taille',
      quantity: 'Quantité',
      addToBag: 'Ajouter au Panier',
      saveWishlist: 'Ajouter aux Favoris',
      savedWishlist: 'Dans vos Favoris',
      viewStudioPhoto: 'Vue Éditoriale',
      view3DInspector: 'Vue Interactive 360°',
      craftsmanshipTitle: 'Proportions & Finitions',
      materialsTitle: 'Composition & Détails',
      shippingTitle: 'Livraison & Écrin',
      shippingBody:
        'Chaque pièce est présentée dans son écrin AUR avec livraison assurée et retour possible sous 30 jours à l’état neuf.',
    },
    cart: {
      title: 'Votre Panier',
      emptyTitle: 'Votre panier est vide.',
      emptySubtitle: 'Parcourez nos créations en or 18 carats et diamants.',
      continueExploring: 'Découvrir la Maison',
      promoPlaceholder: 'Code privilège (ex. AUR10)',
      applyPromo: 'Appliquer',
      promoApplied: 'Remise privilège appliquée',
      promoInvalid: 'Code non reconnu',
      subtotal: 'Sous-total',
      discount: 'Remise Privilège',
      shipping: 'Livraison estimée',
      complimentary: 'Offerte',
      estimatedTax: 'Taxes estimées',
      total: 'Total',
      proceedCheckout: 'Finaliser la Commande',
    },
    checkout: {
      eyebrow: 'COMMANDE CLIENTÈLE PRIVÉE',
      heading: 'Finaliser Votre Commande',
      demoBannerTitle: 'Environnement de Démonstration',
      demoBannerBody:
        'Aucune clé de paiement (Stripe / PayPal) n’est configurée. La validation crée une commande de démonstration locale sans aucun débit réel.',
      contactDelivery: 'Coordonnées & Livraison',
      fullName: 'Nom Complet',
      email: 'Adresse E-mail',
      phone: 'Téléphone',
      country: 'Pays de Destination',
      city: 'Ville',
      address: 'Adresse postale',
      postalCode: 'Code Postal',
      paymentMethod: 'Mode de Règlement',
      stripeLabel: 'Carte via Stripe (Clés requises)',
      paypalLabel: 'PayPal Express (Client ID requis)',
      confirmDemoOrder: 'Enregistrer la Commande Démo',
      orderSummary: 'Récapitulatif',
      orderConfirmedTitle: 'Commande de Démonstration Enregistrée',
      orderConfirmedBody: 'Aucun paiement n’a été prélevé. Retrouvez ce récapitulatif dans votre Compte.',
      viewAccountOrders: 'Voir dans Mon Compte',
      returnStore: 'Retour à la Collection',
    },
    footer: {
      newsletterTitle: 'Cercle Privé AUR',
      newsletterSubtitle: 'Avant-premières de nos nouvelles créations et éditions limitées.',
      newsletterPlaceholder: 'Votre adresse e-mail',
      subscribe: 'S’inscrire',
      subscribed: 'Merci. Votre préférence d’invitation est enregistrée.',
      invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
      customerCare: 'Service Client',
      contactInfo: 'Conciergerie — concierge@aur-maison.example',
      shippingReturns: 'Livraison & Retours',
      privacyPolicy: 'Confidentialité',
      termsConditions: 'Conditions Générales',
      followMaison: 'Réseaux de la Maison',
      copyright: 'AUR Haute Joaillerie. Tous droits réservés.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      collections: 'المجموعات',
      jewelry: 'المجوهرات',
      ourStory: 'قصتنا',
      search: 'بحث',
      account: 'حسابي',
      wishlist: 'المفضلة',
      bag: 'الحقيبة',
    },
    hero: {
      tagline: 'أناقة خالدة. في كل تفصيل.',
      subtitle: 'اكتشف مجوهرات استثنائية صُممت لتتجاوز حدود الزمن.',
      exploreCollection: 'استكشف المجموعة',
      discoverAur: 'اكتشف AUR',
      scrollIndicator: 'مرر للاكتشاف',
    },
    collections: {
      eyebrow: 'مجوهرات راقية',
      heading: 'المجموعات المختارة',
      subheading: 'ستة فصول معمارية منحوتة من الذهب عيار 18 والبلاتين والألماس.',
      viewPieceCount: 'تصاميم',
      exploreLine: 'تصفح المجموعة',
    },
    catalog: {
      eyebrow: 'المجموعة',
      heading: 'إبداعات الدار المميزة',
      allPieces: 'جميع الإبداعات',
      sortLabel: 'ترتيب حسب',
      sortFeatured: 'المميزة',
      sortNewest: 'أحدث الوصول',
      sortPriceAsc: 'السعر: الأقل أولاً',
      sortPriceDesc: 'السعر: الأعلى أولاً',
      sortBestseller: 'الأكثر طلباً',
      addToBag: 'أضف إلى الحقيبة',
      quickInspect: 'معاينة القطعة',
      inStock: 'متوفر للشحن الفوري',
      limitedStock: 'توفر محدود في الدار',
      newBadge: 'إصدار جديد',
    },
    story: {
      eyebrow: 'الدار',
      heading: 'BEYOND BEAUTY. BEYOND TIME.',
      body: 'في AUR، كل قطعة هي تعبير عن الأناقة والدقة والفرادة. اكتشف مجوهرات صُممت لتحتفي بأثمن لحظات الحياة.',
      cta: 'استكشف القطع المميزة',
    },
    pdp: {
      backToCatalog: 'العودة إلى المجموعة',
      reference: 'المرجع',
      selectMetal: 'المعدن الثمين',
      selectSize: 'اختيار المقاس',
      quantity: 'الكمية',
      addToBag: 'أضف إلى الحقيبة',
      saveWishlist: 'حفظ في المفضلة',
      savedWishlist: 'محفوظة في المفضلة',
      viewStudioPhoto: 'الصورة التحريرية',
      view3DInspector: 'معاينة ثلاثية الأبعاد 360°',
      craftsmanshipTitle: 'التناسب والتشطيب',
      materialsTitle: 'المكونات والمواصفات',
      shippingTitle: 'التوصيل والتقديم الفاخر',
      shippingBody:
        'تصل كل قطعة داخل علبة AUR الفاخرة مع توصيل مؤمّن للطلبات المؤهلة وإمكانية الإرجاع خلال 30 يوماً بحالتها الأصلية.',
    },
    cart: {
      title: 'حقيبة التسوق',
      emptyTitle: 'حقيبتك فارغة حالياً.',
      emptySubtitle: 'استكشف تشكيلة الذهب عيار 18 والألماس.',
      continueExploring: 'استكشف التصاميم',
      promoPlaceholder: 'رمز الامتياز (مثل AUR10)',
      applyPromo: 'تطبيق',
      promoApplied: 'تم تطبيق خصم الامتياز',
      promoInvalid: 'الرمز غير صالح',
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم',
      shipping: 'الشحن التقديري',
      complimentary: 'مجاني',
      estimatedTax: 'الضرائب التقديرية',
      total: 'الإجمالي',
      proceedCheckout: 'متابعة لإتمام الطلب',
    },
    checkout: {
      eyebrow: 'إتمام الطلب الخاص',
      heading: 'أكمل طلبك',
      demoBannerTitle: 'بيئة عرض تجريبية للدفع',
      demoBannerBody:
        'مفاتيح مزود الدفع (Stripe / PayPal) غير مفعّلة في هذا العرض. عند التأكيد يتم تسجيل طلب تجريبي محلياً دون سحب أي مبلغ فعلي.',
      contactDelivery: 'بيانات العميل والتوصيل',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      country: 'الدولة',
      city: 'المدينة',
      address: 'العنوان التفصيلي',
      postalCode: 'الرمز البريدي',
      paymentMethod: 'طريقة الدفع',
      stripeLabel: 'بطاقة عبر Stripe (تتطلب مفاتيح حية)',
      paypalLabel: 'PayPal Express (يتطلب Client ID)',
      confirmDemoOrder: 'تأكيد الطلب التجريبي',
      orderSummary: 'ملخص الطلب',
      orderConfirmedTitle: 'تم تسجيل الطلب التجريبي',
      orderConfirmedBody: 'لم يتم خصم أي مبلغ. يمكنك مراجعة تفاصيل الطلب في صفحة حسابي.',
      viewAccountOrders: 'عرض الطلب في الحساب',
      returnStore: 'العودة إلى المتجر',
    },
    footer: {
      newsletterTitle: 'انضم لقائمة AUR الخاصة',
      newsletterSubtitle: 'معاينات خاصة لأحدث الإبداعات والإصدارات الموسمية.',
      newsletterPlaceholder: 'أدخل بريدك الإلكتروني',
      subscribe: 'اشتراك',
      subscribed: 'شكراً لك. تم تسجيل بريدك الإلكتروني بنجاح.',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      customerCare: 'خدمة العملاء',
      contactInfo: 'الكونسيرج الخاص — concierge@aur-maison.example',
      shippingReturns: 'الشحن والإرجاع',
      privacyPolicy: 'سياسة الخصوصية',
      termsConditions: 'الشروط والأحكام',
      followMaison: 'قنوات الدار',
      copyright: 'AUR للمجوهرات الفاخرة. جميع الحقوق محفوظة.',
    },
  },
};
