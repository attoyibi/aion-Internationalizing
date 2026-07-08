'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const languageOptions = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' },
    { code: 'ar', label: 'العربية' }
];

export default function LanguageSelector() {
    const { i18n } = useTranslation();
    const [lang, setLang] = useState(i18n.language || 'en');

    useEffect(() => {
        void i18n.changeLanguage(lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }, [lang, i18n]);

    return (
        <div className="language-switcher">
            <label htmlFor="language-select">Language</label>
            <select
                id="language-select"
                value={lang}
                onChange={(event) => setLang(event.target.value)}
            >
                {languageOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
