import './globals.css';

export const metadata = {
    title: 'LinguaLearn — Partially internationalized',
    description: 'A small internationalization study case with i18n setup.',
};

export default function RootLayout({ children }) {
    const lang = 'en';
    const direction = lang === 'ar' ? 'rtl' : 'ltr';

    return (
        <html lang={lang} dir={direction}>
            <body>{children}</body>
        </html>
    );
}
