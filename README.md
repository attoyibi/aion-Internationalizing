# LinguaLearn Internationalization Study Case

This repository contains two separate Next.js study-case apps for the same mini course platform:

- `version-a/` — hard-coded text only, no i18n.
- `version-b/` — partially internationalized with `react-i18next`, except the hero section is intentionally left hard-coded for learners.

## How to run each version

Each version is a standalone Next.js app. Run them separately in their own folder.

### Run Version A

1. Open `version-a` in your terminal.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000` in your browser.

### Run Version B

1. Open `version-b` in your terminal.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000` in your browser.

## Version summaries

### version-a

A hard-coded Next.js app that demonstrates the problems of embedding visible text directly in JSX. It includes:

- Navbar and button text
- Course details with US-style date and number formatting
- A review card and form error message
- A notice and enrollment/certificate copy

### version-b

A partially internationalized app using `react-i18next` and JSON translation files in `public/locales/{lang}/translation.json`.

- All page text is translated except the hero section.
- Includes English (`en`), German (`de`), and Arabic (`ar`) translations.
- Arabic is ready for RTL layout and is pre-filled for demonstration.

## File references

### version-a

- `app/layout.jsx`
- `app/page.jsx`
- `app/globals.css`

### version-b

- `app/layout.jsx`
- `app/page.jsx`
- `app/LanguageSelector.jsx`
- `i18n.js`
- `public/locales/en/translation.json`
- `public/locales/de/translation.json`
- `public/locales/ar/translation.json`

## Notes

- `version-b` is intended for learners to localize only the hero section by copying the existing i18n pattern.
- Both versions are designed to be easy to read and modify.
