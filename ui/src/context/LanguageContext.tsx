import { createContext, useContext, useState, type ReactNode } from "react";

type Language = "en" | "tr";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        "nav.dashboard": "Dashboard",
        "nav.projects": "Projects",
        "nav.agents": "Agents",
        "nav.approvals": "Approvals",
        "nav.costs": "Costs",
        "nav.activity": "Activity",
        "nav.settings": "Settings",
        "theme.light": "Light Mode Only",
        "language.switch": "Switch to Türkçe",
        "general.loading": "Loading...",
        "general.save": "Save",
        "general.cancel": "Cancel",
        "dashboard.welcome": "Welcome to AiCompany",
        "dashboard.subtitle": "Orchestrating your zero-human company in real-time.",
        "nav.docs": "Documentation",
    },
    tr: {
        "nav.dashboard": "Panel",
        "nav.projects": "Projeler",
        "nav.agents": "Ajanlar",
        "nav.approvals": "Onaylar",
        "nav.costs": "Maliyetler",
        "nav.activity": "Aktivite",
        "nav.settings": "Ayarlar",
        "theme.light": "Sadece Açık Tema",
        "language.switch": "Switch to English",
        "general.loading": "Yükleniyor...",
        "general.save": "Kaydet",
        "general.cancel": "İptal",
        "dashboard.welcome": "AiCompany'ye Hoşgeldiniz",
        "dashboard.subtitle": "Sıfır-insan şirketinizi gerçek zamanlı yönetin.",
        "nav.docs": "Dokümantasyon",
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(() => {
        return (localStorage.getItem("aicompany.lang") as Language) || "tr";
    });

    const changeLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem("aicompany.lang", lang);
    };

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
}
