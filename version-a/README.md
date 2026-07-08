# LinguaLearn Version A

This folder contains the hard-coded study-case app for the internationalization lesson.

## Run the app

1. Open this folder in your terminal.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000` in your browser.

## What this version shows

- Every visible text string is hard-coded in `app/page.jsx`.
- UI labels, buttons, form text, and notices are all embedded in JSX.
- The page contains intentionally rigid US-style formatting for date, number, and currency.
- The app includes a sample course card, review card, enrollment notice, and certificate preview.

## Key files

- `app/page.jsx`
- `app/layout.jsx`
- `app/globals.css`

## Notes

- This version is meant for analysis: learners inspect code and identify hard-coded text, formatting traps, and translation risks.
