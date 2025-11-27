
export const translations = {
  en: {
    // Dashboard Page
    welcomeBack: 'Welcome Back, Purchaser!',
    welcomeSubtext: "Here's a quick overview of your business actions.",
    newPurchase: 'New Purchase',
    newPurchaseDesc: 'Record a new flower purchase from a farmer.',
    newSale: 'New Sale',
    newSaleDesc: 'Create a sale to a vendor and calculate commission.',
    uploadPauti: 'Upload PAUTI',
    uploadPautiDesc: 'Extract data from a PAUTI photo using AI.',
    digitalPauti: 'Digital PAUTI',
    digitalPautiDesc: 'Generate and manage digital bills instantly.',
    analytics: 'Analytics',
    analyticsDesc: 'View your business performance and insights.',
    transactionHistory: 'Transaction History',
    transactionHistoryDesc: 'Browse all your past purchases and sales.',
    manageSubscription: 'Manage Subscription',
    manageSubscriptionDesc: 'Upgrade your plan or manage billing.',
    settings: 'Settings',
    settingsDesc: 'Manage your account and app preferences.',
    open: 'Open',

    // Dashboard Nav
    dashboard: 'Dashboard',
    history: 'History',
    subscriptions: 'Subscriptions',
  },
  hi: {
    // Dashboard Page
    welcomeBack: 'वापस स्वागत है, खरीदार!',
    welcomeSubtext: 'यहां आपके व्यावसायिक कार्यों का संक्षिप्त विवरण दिया गया है।',
    newPurchase: 'नई खरीद',
    newPurchaseDesc: 'किसी किसान से नई फूल खरीद रिकॉर्ड करें।',
    newSale: 'नई बिक्री',
    newSaleDesc: 'एक विक्रेता को बिक्री बनाएं और कमीशन की गणना करें।',
    uploadPauti: 'पावती अपलोड करें',
    uploadPautiDesc: 'AI का उपयोग करके पावती फोटो से डेटा निकालें।',
    digitalPauti: 'डिजिटल पावती',
    digitalPautiDesc: 'तुरंत डिजिटल बिल बनाएं और प्रबंधित करें।',
    analytics: 'एनालिटिक्स',
    analyticsDesc: 'अपने व्यवसाय के प्रदर्शन और अंतर्दृष्टि देखें।',
    transactionHistory: 'लेनदेन का इतिहास',
    transactionHistoryDesc: 'अपनी सभी पिछली खरीद और बिक्री ब्राउज़ करें।',
    manageSubscription: 'सदस्यता प्रबंधित करें',
    manageSubscriptionDesc: ' अपनी योजना को अपग्रेड करें या बिलिंग प्रबंधित करें।',
    settings: 'सेटिंग्स',
    settingsDesc: 'अपने खाते और एप्लिकेशन प्राथमिकताएं प्रबंधित करें।',
    open: 'खोलें',

    // Dashboard Nav
    dashboard: 'डैशबोर्ड',
    history: 'इतिहास',
    subscriptions: 'सदस्यता',
  },
  mr: {
    // Dashboard Page
    welcomeBack: 'परत स्वागत आहे, खरेदीदार!',
    welcomeSubtext: 'तुमच्या व्यवसाय क्रियाकलापांचा येथे एक द्रुत आढावा आहे.',
    newPurchase: 'नवीन खरेदी',
    newPurchaseDesc: 'शेतकऱ्याकडून नवीन फुलांची खरेदी नोंदवा.',
    newSale: 'नवीन विक्री',
    newSaleDesc: 'विक्रेत्याला विक्री तयार करा आणि कमिशनची गणना करा.',
    uploadPauti: 'पावती अपलोड करा',
    uploadPautiDesc: 'AI वापरून पावती फोटोमधून डेटा काढा.',
    digitalPauti: 'डिजिटल पावती',
    digitalPautiDesc: 'त्वरित डिजिटल बिले तयार करा आणि व्यवस्थापित करा.',
    analytics: 'ॲनालिटिक्स',
    analyticsDesc: 'तुमच्या व्यवसायाची कामगिरी आणि अंतर्दृष्टी पहा.',
    transactionHistory: 'व्यवहाराचा इतिहास',
    transactionHistoryDesc: 'तुमच्या सर्व मागील खरेदी आणि विक्री ब्राउझ करा.',
    manageSubscription: 'सदस्यता व्यवस्थापित करा',
    manageSubscriptionDesc: 'तुमची योजना श्रेणीसुधारित करा किंवा बिलिंग व्यवस्थापित करा.',
    settings: 'सेटिंग्ज',
    settingsDesc: 'तुमचे खाते आणि ॲप प्राधान्ये व्यवस्थापित करा.',
    open: 'उघडा',

    // Dashboard Nav
    dashboard: 'डॅशबोर्ड',
    history: 'इतिहास',
    subscriptions: 'सदस्यता',
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations['en'];
