# LinguaLearn Version B

This folder contains the partially internationalized study-case app for the internationalization lesson.

## Run the app

1. Open this folder in your terminal.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000` in your browser.

## What this version shows

- The app uses `react-i18next` with JSON files under `public/locales/{lang}/translation.json`.
- Most page text is already localized through translation keys.
- The hero section is intentionally left hard-coded so learners can localize it as a task.
- Language switching works for English, German, and Arabic, including RTL layout in Arabic.

## Hero localization task

Localize only the hero section by adding translation keys and values in:

- `app/page.jsx` (hero section currently hard-coded)
- `public/locales/en/translation.json`
- `public/locales/de/translation.json`
- `public/locales/ar/translation.json`

The hero section already has a nearby i18n pattern in the rest of the page.

## Key files

- `app/page.jsx`
- `app/layout.jsx`
- `app/LanguageSelector.jsx`
- `i18n.js`
- `public/locales/en/translation.json`
- `public/locales/de/translation.json`
- `public/locales/ar/translation.json`
