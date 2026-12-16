export type Language = "en" | "hi";

export interface TranslationDictionary {
  brandName: string;
  brandTagline: string;
  nav: {
    home: string;
    dashboard: string;
    assistant: string;
    diseaseDetection: string;
    cropRecommendation: string;
    fertilizerAdvisor: string;
    weather: string;
    mandiPrices: string;
    schemes: string;
    irrigation: string;
    myFarm: string;
    cropCalendar: string;
    expenses: string;
    knowledge: string;
    profile: string;
    login: string;
    register: string;
    logout: string;
  };
  common: {
    loading: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    search: string;
    filter: string;
    refresh: string;
    exportReport: string;
    demoBadge: string;
    demoBanner: string;
    disclaimer: string;
    lightMode: string;
    darkMode: string;
    language: string;
    notifications: string;
    viewAll: string;
    back: string;
    submit: string;
    configured: string;
    notConfigured: string;
  };
  landing: {
    heroHeadline: string;
    heroSubtitle: string;
    getStarted: string;
    exploreFeatures: string;
    badge: string;
    howItWorksTitle: string;
    featuresTitle: string;
    aiSuiteTitle: string;
    benefitsTitle: string;
    testimonialsTitle: string;
    testimonialsDisclaimer: string;
    faqTitle: string;
  };
  dashboard: {
    welcomeBack: string;
    totalLand: string;
    activeCrops: string;
    cropHealth: string;
    weatherAlerts: string;
    todaysGuidance: string;
    liveWeather: string;
    mandiSnapshot: string;
    schemeUpdates: string;
    quickAiTools: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    brandName: "KrishiMitra AI",
    brandTagline: "Smart Precision Farming Companion",
    nav: {
      home: "Home",
      dashboard: "Dashboard",
      assistant: "AI Assistant",
      diseaseDetection: "Disease Detection",
      cropRecommendation: "Crop Advisor",
      fertilizerAdvisor: "Fertilizer Advisor",
      weather: "Weather & Alerts",
      mandiPrices: "Mandi Prices",
      schemes: "Govt Schemes",
      irrigation: "Smart Irrigation",
      myFarm: "My Farm & Plots",
      cropCalendar: "Crop Calendar",
      expenses: "Expense Tracker",
      knowledge: "Knowledge Library",
      profile: "Profile & Settings",
      login: "Sign In",
      register: "Get Started",
      logout: "Sign Out",
    },
    common: {
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      add: "Add",
      search: "Search",
      filter: "Filter",
      refresh: "Refresh",
      exportReport: "Download Report",
      demoBadge: "Demo Preview",
      demoBanner:
        "You are viewing Demo Preview Mode with sample farm records stored locally in your browser. Configure Supabase to persist private farmer accounts.",
      disclaimer:
        "Advisory guidance only. Always verify critical chemical, financial, and crop decisions with your local Krishi Vigyan Kendra (KVK) or agronomist.",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      language: "Language",
      notifications: "Notifications",
      viewAll: "View all",
      back: "Back",
      submit: "Submit",
      configured: "Configured",
      notConfigured: "Setup Required",
    },
    landing: {
      heroHeadline: "Empowering Farmers with Artificial Intelligence",
      heroSubtitle:
        "Your Smart Farming Partner for Better Decisions and Higher Yields.",
      getStarted: "Get Started",
      exploreFeatures: "Explore Features",
      badge: "Built for Indian Agriculture • EN & हिन्दी",
      howItWorksTitle: "How KrishiMitra AI Works",
      featuresTitle: "Everything a Modern Indian Farm Needs",
      aiSuiteTitle: "Specialized Agricultural AI Modules",
      benefitsTitle: "Measurable Impact Across Every Season",
      testimonialsTitle: "Farmer Stories",
      testimonialsDisclaimer:
        "Illustrative sample stories for platform demonstration.",
      faqTitle: "Frequently Asked Questions",
    },
    dashboard: {
      welcomeBack: "Welcome back",
      totalLand: "Total Cultivated Land",
      activeCrops: "Active Crops",
      cropHealth: "Crop Health Overview",
      weatherAlerts: "Active Weather Alerts",
      todaysGuidance: "Today's Farming Recommendations",
      liveWeather: "Live Local Weather",
      mandiSnapshot: "Mandi Market Snapshot",
      schemeUpdates: "Government Schemes",
      quickAiTools: "Quick Access to AI Tools",
    },
  },
  hi: {
    brandName: "कृषिमित्र AI",
    brandTagline: "स्मार्ट कृषि और सटीक खेती साथी",
    nav: {
      home: "होम",
      dashboard: "डैशबोर्ड",
      assistant: "AI कृषि सहायक",
      diseaseDetection: "रोग पहचान (AI)",
      cropRecommendation: "फसल सलाहकार",
      fertilizerAdvisor: "उर्वरक सलाहकार",
      weather: "मौसम और अलर्ट",
      mandiPrices: "मंडी भाव",
      schemes: "सरकारी योजनाएं",
      irrigation: "स्मार्ट सिंचाई",
      myFarm: "मेरा खेत और प्लॉट",
      cropCalendar: "फसल कैलेंडर",
      expenses: "खर्च और आय खाता",
      knowledge: "ज्ञान पुस्तकालय",
      profile: "प्रोफ़ाइल और सेटिंग्स",
      login: "लॉग इन",
      register: "शुरू करें",
      logout: "लॉग आउट",
    },
    common: {
      loading: "लोड हो रहा है...",
      save: "सहेजें",
      cancel: "रद्द करें",
      delete: "हटाएं",
      edit: "संपादित करें",
      add: "जोड़ें",
      search: "खोजें",
      filter: "फ़िल्टर",
      refresh: "रीफ़्रेश करें",
      exportReport: "रिपोर्ट डाउनलोड करें",
      demoBadge: "डेमो प्रीव्यू",
      demoBanner:
        "आप डेमो प्रीव्यू मोड देख रहे हैं (ब्राउज़र में स्थानीय सैंपल डेटा)। निजी किसान खाते सहेजने के लिए Supabase कॉन्फ़िगर करें।",
      disclaimer:
        "यह केवल कृषि सलाह है। किसी भी रसायन, खाद या वित्तीय निर्णय से पहले अपने नजदीकी कृषि विज्ञान केंद्र (KVK) या कृषि विशेषज्ञ से पुष्टि करें।",
      lightMode: "लाइट मोड",
      darkMode: "डार्क मोड",
      language: "भाषा",
      notifications: "सूचनाएं",
      viewAll: "सभी देखें",
      back: "वापस",
      submit: "जमा करें",
      configured: "कॉन्फ़िगर है",
      notConfigured: "सेटअप आवश्यक",
    },
    landing: {
      heroHeadline: "आर्टिफिशियल इंटेलिजेंस से किसानों का सशक्तिकरण",
      heroSubtitle:
        "बेहतर फैसलों और अधिक उपज के लिए आपका स्मार्ट खेती साथी।",
      getStarted: "शुरू करें",
      exploreFeatures: "विशेषताएं देखें",
      badge: "भारतीय कृषि के लिए निर्मित • EN और हिन्दी",
      howItWorksTitle: "कृषिमित्र AI कैसे काम करता है",
      featuresTitle: "आधुनिक भारतीय खेती के लिए संपूर्ण समाधान",
      aiSuiteTitle: "विशेषज्ञ कृषि AI टूल्स",
      benefitsTitle: "हर मौसम में बेहतर निर्णय और लाभ",
      testimonialsTitle: "किसानों के अनुभव",
      testimonialsDisclaimer:
        "प्लेटफ़ॉर्म प्रदर्शन के लिए उदाहरणात्मक नमूना कहानियां।",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    },
    dashboard: {
      welcomeBack: "स्वागत है",
      totalLand: "कुल कृषि भूमि",
      activeCrops: "सक्रिय फसलें",
      cropHealth: "फसल स्वास्थ्य सारांश",
      weatherAlerts: "सक्रिय मौसम चेतावनी",
      todaysGuidance: "आज की कृषि सलाह",
      liveWeather: "लाइव स्थानीय मौसम",
      mandiSnapshot: "मंडी भाव झलक",
      schemeUpdates: "सरकारी योजनाएं",
      quickAiTools: "AI टूल्स त्वरित उपयोग",
    },
  },
};
