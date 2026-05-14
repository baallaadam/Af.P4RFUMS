import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type Language = 'fr' | 'ar'

const translations = {
  fr: {
    // Navigation
    menu: 'Menu',
    men: 'Homme',
    women: 'Femme',
    offers: 'Offres',
    packs: 'Packs',
    contact: 'Contact',
    cart: 'Panier',
    favorites: 'Favoris',
    checkout: 'Checkout',
    delivery: 'Livraison',
    newArrivals: 'Nouveautés',
    bestSellers: 'Meilleures ventes',
    close: 'Fermer',

    // Home
    shopNow: 'Découvrir',
    luxuryFragrances: 'Luxury Inspired Fragrances',
    tagline: 'Elegance. Identity. Presence.',
    forHim: 'Pour Lui',
    mensCollection: "Collection Homme",
    forHer: 'Pour Elle',
    womensCollection: "Collection Femme",
    exclusiveOffers: 'Offres Exclusives',
    bundleAndSave: 'Pack & Économisez',
    bundleDesc: 'Créez votre collection parfaite avec nos offres bundles exclusives',
    mensBundles: "Bundles Homme",
    womensBundles: "Bundles Femme",
    testimonials: 'Témoignages',
    customerExperiences: 'Avis Clients',
    exclusiveFragrance: 'Collection Exclusive',
    craftedForElegance: "Conçue pour l'élégance et l'identité intemporelle",
    viewAllOffers: 'Voir toutes les offres',
    freeShipping: 'Livraison gratuite à Agadir',
    freeMorocco: 'Livraison rapide partout au Maroc',

    // Product
    addToCart: 'Ajouter au panier',
    buyNow: 'Commander',
    viewDetails: 'Voir les détails',
    backToCollection: 'Retour à la collection',
    fragranceNotes: 'Notes Olfactives',
    topNotes: 'Notes de Tête',
    middleNotes: 'Notes de Coeur',
    baseNotes: 'Notes de Fond',
    description: 'Description',
    quantity: 'Quantité',
    size: 'Taille',
    type: 'Type',
    youMayAlsoLike: 'Vous aimerez aussi',
    bestSeller: 'Meilleure Vente',
    reviews: 'avis',
    addedToCart: 'Ajouté au panier !',
    addedToFavorites: 'Ajouté aux favoris',
    removedFromFavorites: 'Retiré des favoris',
    relatedProducts: 'Produits similaires',
    disclaimer: "Fragrance inspirée. Ce produit n'est pas affilié, approuvé ou associé à une marque de créateur. Les noms sont utilisés pour l'inspiration olfactive uniquement.",

    // Cart
    yourCart: 'Votre Panier',
    cartEmpty: 'Votre panier est vide',
    cartEmptyDesc: 'Découvrez nos fragrances de luxe et trouvez votre signature olfactive',
    shopNowBtn: 'Acheter maintenant',
    orderSummary: 'Résumé de Commande',
    subtotal: 'Sous-total',
    shipping: 'Livraison',
    free: 'Gratuite',
    total: 'Total',
    proceedCheckout: 'Passer à la caisse',
    secureCheckout: 'Paiement sécurisé',
    continueShopping: 'Continuer mes achats',
    clearCart: 'Vider le panier',
    perfumesBundle: 'Parfums Bundle',
    selected: 'Sélectionnés',

    // Checkout
    checkout2: 'Commande',
    yourInformation: 'Vos Informations',
    fullName: 'Nom complet',
    phoneWhatsapp: 'Téléphone (WhatsApp)',
    city: 'Ville',
    deliveryAddress: 'Adresse de livraison',
    paymentMethod: 'Mode de paiement',
    cashOnDelivery: 'Paiement à la livraison',
    payOnReceive: 'Payez quand vous recevez votre commande',
    placeOrder: 'Confirmer la commande',
    processing: 'En cours...',
    secureOrder: 'Commande sécurisée',
    orderWhatsApp: 'Votre commande sera envoyée sur notre WhatsApp pour confirmation',
    backToCart: 'Retour au panier',
    namePlaceholder: 'Entrez votre nom complet',
    cityPlaceholder: 'Votre ville',
    addressPlaceholder: 'Adresse complète de livraison',

    // Order Success
    orderSent: 'Commande Envoyée !',
    orderSentDesc: "Votre commande a été transmise sur notre WhatsApp. Nous vous contacterons sous peu pour confirmer votre livraison.",
    orderSentDesc2: "Préparez-vous à recevoir votre fragrance de luxe directement chez vous.",
    contactWhatsApp: 'Contacter sur WhatsApp',
    continueShopping2: 'Continuer mes achats',
    orderConfirmation: 'Confirmation de Commande',
    thankYou: 'Merci pour votre confiance',
    orderRef: 'Référence commande',
    estimatedDelivery: 'Livraison estimée : 2-5 jours ouvrables',

    // Favorites
    myFavorites: 'Mes Favoris',
    favoritesEmpty: 'Aucun favori pour le moment',
    favoritesEmptyDesc: 'Explorez notre collection et ajoutez vos fragrances préférées',
    exploreCollection: 'Explorer la collection',

    // Footer
    quickLinks: 'Liens Rapides',
    contactUs: 'Nous Contacter',
    returnsPolicy: 'Politique de Retour',
    privacyPolicy: 'Confidentialité',
    termsOfUse: "Conditions d'utilisation",
    allRightsReserved: 'Tous droits réservés.',
    footerDesc: "Fragrances de luxe inspirées, créées avec passion. Chaque flacon représente l'élégance, l'identité et la présence.",
    footerDisclaimer: "Fragrance inspirée. Ce produit n'est pas affilié à une marque de créateur. Les noms sont utilisés pour l'inspiration olfactive uniquement.",
    inspiredFragrance: 'Fragrance Inspirée',

    // Trust pages
    livraisonTitle: 'Politique de Livraison',
    retourTitle: 'Politique de Retour',
    confidentialiteTitle: 'Politique de Confidentialité',
    conditionsTitle: "Conditions d'Utilisation",
    contactTitle: 'Contactez-Nous',

    // Offers page
    choosePerfumes: 'Choisissez vos Parfums',
    selectFragrances: 'Sélectionnez vos Fragrances',
    confirmBundle: 'Confirmer le Pack',
    backToOffers: 'Retour aux offres',
    selectCount: 'Sélectionnez',
    fragrances: 'fragrances',
    selected2: 'sélectionnés',
    savings: 'Économie',
    addBundleToCart: 'Ajouter au panier',

    // WhatsApp message format
    newOrder: '🛍️ NOUVELLE COMMANDE — AF PARFUM',
    orderDetails: '📦 DÉTAILS DE LA COMMANDE',
    productInfo: '🔹 Produit',
    quantityLabel: '🔹 Quantité',
    priceLabel: '🔹 Prix',
    customerInfo: '👤 INFORMATIONS CLIENT',
    nameLabel: '📌 Nom',
    phoneLabel: '📞 Téléphone',
    cityLabel: '📍 Ville',
    addressLabel: '🏠 Adresse',
    orderSummaryLabel: '💳 RÉCAPITULATIF',
    subtotalLabel: '• Sous-total',
    deliveryLabel: '• Livraison',
    totalLabel: '💰 TOTAL',
    paymentLabel: '💵 Paiement',
    codLabel: 'Paiement à la livraison (COD)',
    thankYouMsg: '✨ Merci pour votre commande ! Nous confirmerons sous peu.',
  },
  ar: {
    // Navigation
    menu: 'القائمة',
    men: 'رجالي',
    women: 'نسائي',
    offers: 'العروض',
    packs: 'الباقات',
    contact: 'اتصل بنا',
    cart: 'السلة',
    favorites: 'المفضلة',
    checkout: 'إتمام الطلب',
    delivery: 'التوصيل',
    newArrivals: 'جديد',
    bestSellers: 'الأكثر مبيعاً',
    close: 'إغلاق',

    // Home
    shopNow: 'اكتشف',
    luxuryFragrances: 'عطور فاخرة ملهمة',
    tagline: 'الأناقة. الهوية. الحضور.',
    forHim: 'له',
    mensCollection: 'مجموعة الرجال',
    forHer: 'لها',
    womensCollection: 'مجموعة النساء',
    exclusiveOffers: 'عروض حصرية',
    bundleAndSave: 'باقات واوفر',
    bundleDesc: 'أنشئ مجموعتك المثالية مع عروض الباقات الحصرية لدينا',
    mensBundles: 'باقات الرجال',
    womensBundles: 'باقات النساء',
    testimonials: 'شهادات',
    customerExperiences: 'آراء العملاء',
    exclusiveFragrance: 'مجموعة حصرية',
    craftedForElegance: 'مصنوعة للأناقة والهوية الخالدة',
    viewAllOffers: 'عرض جميع العروض',
    freeShipping: 'توصيل مجاني في أكادير',
    freeMorocco: 'توصيل سريع في جميع أنحاء المغرب',

    // Product
    addToCart: 'أضف إلى السلة',
    buyNow: 'اطلب الآن',
    viewDetails: 'عرض التفاصيل',
    backToCollection: 'العودة إلى المجموعة',
    fragranceNotes: 'مكونات العطر',
    topNotes: 'النوتات العليا',
    middleNotes: 'النوتات الوسطى',
    baseNotes: 'النوتات الأساسية',
    description: 'الوصف',
    quantity: 'الكمية',
    size: 'الحجم',
    type: 'النوع',
    youMayAlsoLike: 'قد يعجبك أيضاً',
    bestSeller: 'الأكثر مبيعاً',
    reviews: 'تقييم',
    addedToCart: 'تمت الإضافة إلى السلة',
    addedToFavorites: 'تمت الإضافة إلى المفضلة',
    removedFromFavorites: 'تمت الإزالة من المفضلة',
    relatedProducts: 'منتجات مشابهة',
    disclaimer: 'عطر ملهم. هذا المنتج غير تابع لأي علامة تجارية مصممة ولا مؤيد منها. الأسماء مستخدمة للإلهام العطري فقط.',

    // Cart
    yourCart: 'سلة التسوق',
    cartEmpty: 'سلتك فارغة',
    cartEmptyDesc: 'اكتشف عطورنا الفاخرة وابحث عن توقيعك العطري',
    shopNowBtn: 'تسوق الآن',
    orderSummary: 'ملخص الطلب',
    subtotal: 'المجموع الفرعي',
    shipping: 'التوصيل',
    free: 'مجاني',
    total: 'الإجمالي',
    proceedCheckout: 'إتمام الطلب',
    secureCheckout: 'دفع آمن',
    continueShopping: 'متابعة التسوق',
    clearCart: 'إفراغ السلة',
    perfumesBundle: 'باقة عطور',
    selected: 'المحدد',

    // Checkout
    checkout2: 'تأكيد الطلب',
    yourInformation: 'معلوماتك',
    fullName: 'الاسم الكامل',
    phoneWhatsapp: 'الهاتف (واتساب)',
    city: 'المدينة',
    deliveryAddress: 'عنوان التوصيل',
    paymentMethod: 'طريقة الدفع',
    cashOnDelivery: 'الدفع عند الاستلام',
    payOnReceive: 'ادفع عند استلام طلبك',
    placeOrder: 'تأكيد الطلب',
    processing: 'جارٍ المعالجة...',
    secureOrder: 'طلب آمن',
    orderWhatsApp: 'سيتم إرسال طلبك على واتساب للتأكيد',
    backToCart: 'العودة إلى السلة',
    namePlaceholder: 'أدخل اسمك الكامل',
    cityPlaceholder: 'مدينتك',
    addressPlaceholder: 'عنوان التوصيل الكامل',

    // Order Success
    orderSent: 'تم إرسال الطلب !',
    orderSentDesc: 'تم إرسال طلبك على واتساب. سنتواصل معك قريباً لتأكيد التوصيل.',
    orderSentDesc2: 'استعد لاستلام عطرك الفاخر مباشرة على بابك.',
    contactWhatsApp: 'التواصل على واتساب',
    continueShopping2: 'متابعة التسوق',
    orderConfirmation: 'تأكيد الطلب',
    thankYou: 'شكراً لثقتك بنا',
    orderRef: 'رقم الطلب',
    estimatedDelivery: 'التوصيل المتوقع: 2-5 أيام عمل',

    // Favorites
    myFavorites: 'مفضلتي',
    favoritesEmpty: 'لا توجد مفضلات حتى الآن',
    favoritesEmptyDesc: 'استكشف مجموعتنا وأضف عطورك المفضلة',
    exploreCollection: 'استكشاف المجموعة',

    // Footer
    quickLinks: 'روابط سريعة',
    contactUs: 'تواصل معنا',
    returnsPolicy: 'سياسة الإرجاع',
    privacyPolicy: 'الخصوصية',
    termsOfUse: 'شروط الاستخدام',
    allRightsReserved: 'جميع الحقوق محفوظة.',
    footerDesc: 'عطور فاخرة ملهمة، مصنوعة بشغف. كل زجاجة تمثل الأناقة والهوية والحضور.',
    footerDisclaimer: 'عطر ملهم. هذا المنتج غير تابع لأي علامة تجارية مصممة. الأسماء مستخدمة للإلهام العطري فقط.',
    inspiredFragrance: 'عطر ملهم',

    // Trust pages
    livraisonTitle: 'سياسة التوصيل',
    retourTitle: 'سياسة الإرجاع',
    confidentialiteTitle: 'سياسة الخصوصية',
    conditionsTitle: 'شروط الاستخدام',
    contactTitle: 'تواصل معنا',

    // Offers page
    choosePerfumes: 'اختر عطورك',
    selectFragrances: 'اختر العطور',
    confirmBundle: 'تأكيد الباقة',
    backToOffers: 'العودة إلى العروض',
    selectCount: 'اختر',
    fragrances: 'عطور',
    selected2: 'المحدد',
    savings: 'توفير',
    addBundleToCart: 'أضف إلى السلة',

    // WhatsApp message format
    newOrder: '🛍️ طلب جديد — AF PARFUM',
    orderDetails: '📦 تفاصيل الطلب',
    productInfo: '🔹 المنتج',
    quantityLabel: '🔹 الكمية',
    priceLabel: '🔹 السعر',
    customerInfo: '👤 معلومات العميل',
    nameLabel: '📌 الاسم',
    phoneLabel: '📞 الهاتف',
    cityLabel: '📍 المدينة',
    addressLabel: '🏠 العنوان',
    orderSummaryLabel: '💳 ملخص الطلب',
    subtotalLabel: '• المجموع الفرعي',
    deliveryLabel: '• التوصيل',
    totalLabel: '💰 الإجمالي',
    paymentLabel: '💵 الدفع',
    codLabel: 'الدفع عند الاستلام',
    thankYouMsg: '✨ شكراً لطلبك! سنؤكد قريباً.',
  }
}

export type TranslationKey = keyof typeof translations.fr

interface LanguageContextType {
  lang: Language
  setLang: (l: Language) => void
  t: (key: TranslationKey) => string
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'fr',
  setLang: () => {},
  t: (key) => translations.fr[key] || key,
  isRTL: false,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      return (localStorage.getItem('af-lang') as Language) || 'fr'
    } catch {
      return 'fr'
    }
  })

  const setLang = (l: Language) => {
    setLangState(l)
    try {
      localStorage.setItem('af-lang', l)
    } catch {}
  }

  const isRTL = lang === 'ar'

  const t = (key: TranslationKey): string => {
    return translations[lang][key] || translations.fr[key] || key
  }

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang, isRTL])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
