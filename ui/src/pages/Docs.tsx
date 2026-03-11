import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { MarkdownBody } from "../components/MarkdownBody";
import { useBreadcrumbs } from "../context/BreadcrumbContext";

// @ts-ignore
import setupMdStrEN from "../../../docs/SETUP.md?raw";
// @ts-ignore
import architectureMdStrEN from "../../../docs/ARCHITECTURE.md?raw";
// @ts-ignore
import agentsMdStrEN from "../../../docs/AGENTS.md?raw";
// @ts-ignore
import contributingMdStrEN from "../../../docs/CONTRIBUTING.md?raw";

const docsContent = {
    setup: {
        en: setupMdStrEN,
        // We will extract TR from the same file if they are combined, or we can just pass the string.
        // The user previously told me "tüm .md dosyalarını en baştan daha anlaşılır yaz ve iki dil ile olsun TR EN diye"
        // I see `SETUP.md` has TR/EN content inside it or we can just render the file directly.
    },
    architecture: {
        en: architectureMdStrEN,
    },
    agents: {
        en: agentsMdStrEN,
    },
    contributing: {
        en: contributingMdStrEN,
    }
};

const TABS = [
    { id: "setup", label: { en: "Setup", tr: "Kurulum" } },
    { id: "architecture", label: { en: "Architecture", tr: "Mimari" } },
    { id: "agents", label: { en: "Agents", tr: "Ajanlar" } },
    { id: "contributing", label: { en: "Contributing", tr: "Katkıda Bulunma" } },
];

export function DocsPage() {
    const { language } = useLanguage();
    const { setBreadcrumbs } = useBreadcrumbs();
    const [activeTab, setActiveTab] = useState(TABS[0].id);

    useEffect(() => {
        setBreadcrumbs([{ label: language === "en" ? "Documentation" : "Dokümantasyon" }]);
    }, [setBreadcrumbs, language]);

    // Extract the specific language part if the markdown contains both.
    // We assume the documents use "## English" and "## Türkçe" or similar headers.
    const rawContent = docsContent[activeTab as keyof typeof docsContent].en;

    // Custom splitting logic for TR/EN docs if they have 🇺🇸 English and 🇹🇷 Türkçe sections
    let displayContent = rawContent;

    const trMarker = '<h2 id="türkçe">🇹🇷 Türkçe</h2>';
    const enMarker = '<h2 id="english">🇺🇸 English</h2>';

    if (language === "tr" && rawContent.includes(trMarker)) {
        displayContent = rawContent.split(trMarker)[1] || rawContent;
        if (displayContent.includes(enMarker)) {
            displayContent = displayContent.split(enMarker)[0];
        }
    } else if (language === "en" && rawContent.includes(enMarker)) {
        displayContent = rawContent.split(enMarker)[1] || rawContent;
        if (displayContent.includes(trMarker)) {
            displayContent = displayContent.split(trMarker)[0];
        }
    }

    // Fallback cleanup if the user just wrote the emoji directly without the HTML tag
    if (language === "tr" && displayContent === rawContent && rawContent.includes("🇹🇷 Türkçe")) {
        displayContent = rawContent.split("🇹🇷 Türkçe")[1] || rawContent;
    }
    if (language === "en" && displayContent === rawContent && rawContent.includes("🇺🇸 English")) {
        displayContent = rawContent.split("🇺🇸 English")[1] || rawContent;
        displayContent = displayContent.split("🇹🇷 Türkçe")[0];
    }

    // Remove potential leftover markdown horizontal rules or loose closing tags at the very start
    displayContent = displayContent.replace(/^(<\/h2>|---|\\n)+/g, "").trim();

    return (
        <div className="mx-auto max-w-4xl py-6 space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">
                    {language === "en" ? "Documentation" : "Dokümantasyon"}
                </h1>
                <p className="text-muted-foreground">
                    {language === "en"
                        ? "Learn how to set up, architecture details, and how to collaborate."
                        : "Kurulum, mimari detaylar ve nasıl katkıda bulunacağınızı öğrenin."}
                </p>
            </div>

            <div className="flex gap-4 border-b border-border overflow-x-auto pb-[1px]">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors border-b-2 ${activeTab === tab.id
                            ? "border-primary text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                            }`}
                    >
                        {tab.label[language as keyof typeof tab.label]}
                    </button>
                ))}
            </div>

            <div className="bg-card rounded-lg border border-border p-8 min-h-[500px]">
                <MarkdownBody>{displayContent}</MarkdownBody>
            </div>
        </div>
    );
}
