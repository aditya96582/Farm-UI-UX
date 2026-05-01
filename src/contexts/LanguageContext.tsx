import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    // Header
    dashboard: 'Dashboard',
    services: 'Services',
    marketplace: 'Marketplace',
    insights: 'Insights',
    login: 'Login',
    logout: 'Logout',
    profile: 'Profile',
    
    // Hero Section
    heroTitle: 'Revolutionize Your Farm with Smart Agriculture Technology',
    heroSubtitle: 'Integrated platform combining AI insights, precision irrigation, market intelligence, financial services, and comprehensive agricultural testing',
    getStarted: 'Get Started',
    learnMore: 'Learn More',
    
    // Services
    servicesTitle: 'Complete Agricultural Technology Suite',
    servicesSubtitle: 'Five powerful modules working together to revolutionize your farming operations',
    launch: 'Launch',
    
    // Service Names
    agrimindAI: 'AgriMind AI',
    agrimindSubtitle: 'Crop Advisory & Insights',
    hydroSmart: 'HydroSmart Control',
    hydroSubtitle: 'Irrigation & Automation',
    mandiPulse: 'MandiPulse',
    mandiSubtitle: 'Trade Intel & Pricing',
    krishiFin: 'KrishiFin',
    krishiSubtitle: 'Credit & Insurance',
    terraSense: 'TerraSense Lab',
    terraSubtitle: 'Soil, Pest & Climate Health',
    
    // Auth
    signIn: 'Sign In',
    signUp: 'Sign Up',
    email: 'Email',
    password: 'Password',
    displayName: 'Display Name',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    createAccount: 'Create Account',
    signInToAccount: 'Sign in to your account',
    
    // Equipment Marketplace
    equipmentTitle: 'Equipment & Resource Marketplace',
    equipmentSubtitle: 'Find and trade agricultural equipment, seeds, and resources',
    recentListings: 'Recent Listings',
    viewAll: 'View All',
    
    // AI Camera
    aiCameraTitle: 'AI-Powered Crop Monitoring',
    aiCameraSubtitle: 'Advanced computer vision for real-time crop health analysis',
    startAnalysis: 'Start Analysis',
  },
  hi: {
    // Header
    dashboard: 'डैशबोर्ड',
    services: 'सेवाएं',
    marketplace: 'बाज़ार',
    insights: 'अंतर्दृष्टि',
    login: 'लॉगिन',
    logout: 'लॉगआउट',
    profile: 'प्रोफ़ाइल',
    
    // Hero Section
    heroTitle: 'स्मार्ट कृषि प्रौद्योगिकी के साथ अपने खेत में क्रांति लाएं',
    heroSubtitle: 'एआई अंतर्दृष्टि, सटीक सिंचाई, बाजार बुद्धिमत्ता, वित्तीय सेवाओं और व्यापक कृषि परीक्षण को मिलाने वाला एकीकृत प्लेटफॉर्म',
    getStarted: 'शुरू करें',
    learnMore: 'और जानें',
    
    // Services
    servicesTitle: 'संपूर्ण कृषि प्रौद्योगिकी सूट',
    servicesSubtitle: 'पांच शक्तिशाली मॉड्यूल मिलकर आपके कृषि संचालन में क्रांति लाते हैं',
    launch: 'लॉन्च करें',
    
    // Service Names
    agrimindAI: 'एग्रीमाइंड एआई',
    agrimindSubtitle: 'फसल सलाह और अंतर्दृष्टि',
    hydroSmart: 'हाइड्रोस्मार्ट नियंत्रण',
    hydroSubtitle: 'सिंचाई और स्वचालन',
    mandiPulse: 'मंडी पल्स',
    mandiSubtitle: 'व्यापार बुद्धि और मूल्य निर्धारण',
    krishiFin: 'कृषि फिन',
    krishiSubtitle: 'ऋण और बीमा',
    terraSense: 'टेरासेंस लैब',
    terraSubtitle: 'मिट्टी, कीट और जलवायु स्वास्थ्य',
    
    // Auth
    signIn: 'साइन इन करें',
    signUp: 'साइन अप करें',
    email: 'ईमेल',
    password: 'पासवर्ड',
    displayName: 'प्रदर्शन नाम',
    dontHaveAccount: 'खाता नहीं है?',
    alreadyHaveAccount: 'पहले से खाता है?',
    createAccount: 'खाता बनाएं',
    signInToAccount: 'अपने खाते में साइन इन करें',
    
    // Equipment Marketplace
    equipmentTitle: 'उपकरण और संसाधन बाज़ार',
    equipmentSubtitle: 'कृषि उपकरण, बीज और संसाधन खोजें और व्यापार करें',
    recentListings: 'हाल की सूची',
    viewAll: 'सभी देखें',
    
    // AI Camera
    aiCameraTitle: 'एआई-संचालित फसल निगरानी',
    aiCameraSubtitle: 'वास्तविक समय फसल स्वास्थ्य विश्लेषण के लिए उन्नत कंप्यूटर दृष्टि',
    startAnalysis: 'विश्लेषण शुरू करें',
  }
};

interface LanguageContextType {
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  t: (key: keyof typeof translations.en) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key] || translations.en[key];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}