"use client";

import { useCallback, useEffect, useState } from "react";
import { Globe } from "lucide-react";
import i18n from "@/i18n/i18n";
import { useTranslation } from "react-i18next";

const STORAGE_KEY = "language";

function applyLanguageToDocument(lang) {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
}

export default function LanguageSwitcher() {
    const [lang, setLang] = useState("en");
    const { t } = useTranslation();

    useEffect(() => {
        const stored = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
        const initialLang = stored === "ar" ? "ar" : "en";

        setLang(initialLang);
        applyLanguageToDocument(initialLang);
        i18n.changeLanguage(initialLang);
    }, []);

    const toggle = useCallback(async () => {
        const nextLang = lang === "en" ? "ar" : "en";
        setLang(nextLang);

        window.localStorage.setItem(STORAGE_KEY, nextLang);
        applyLanguageToDocument(nextLang);

        await i18n.changeLanguage(nextLang);
    }, [lang]);

    return (
        <button
            type="button"
            onClick={toggle}
            className="relative inline-flex items-center justify-center gap-2.5 rounded-lg bg-surface/60 text-text transition hover:border-primary hover:text-primary"
            aria-label="Toggle language"
            title="Toggle language"
        >
            <Globe className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
            <span className='hidden md:inline'>{t('languageText')}</span>
        </button>
    );
}