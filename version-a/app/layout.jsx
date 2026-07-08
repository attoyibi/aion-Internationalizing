import './globals.css';

export const metadata = {
    title: 'LinguaLearn — Hard-coded course',
    description: 'A small internationalization study case with hard-coded text.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
