# VerbaAI

**Live demo:** https://verba-ai.netlify.app

A translation app that sends your text to Google's Gemini API and returns a
translation in Spanish, Korean, or French. Non-Latin scripts like Korean also
come back with a romanized version, so you can say it even if you can't read it.

## Stack

React, TypeScript, Vite, Tailwind CSS, the `@google/genai` SDK, Vitest + React
Testing Library. Hosted on Netlify.

## Running locally

```bash
npm install
```

Create a `.env` file in the project root with your Gemini API key:

```
VITE_GEMINI_API_KEY=your-key-here
```

Then start the dev server:

```bash
npm run dev
```

Run the tests:

```bash
npx vitest run
```

## How it works

- Pick a language, type your text, and click Translate.
- `handleSubmit` skips the API call on empty input, disables the button while
  waiting, and shows the result or a plain error message.
- `translateText` sends one prompt to `gemini-3.5-flash-lite`: translate,
  romanize non-Latin scripts, keep tone and emoji, and return only the
  translation.
- Dark mode is stored in a `ThemeContext`, saved to localStorage, and applied
  with Tailwind `dark:` classes.

## User feedback

I had friends and family use the app with a task: "translate something you'd
say to someone." Changes I made from what they told me:

- They didn't know where the result would show, so I added an output box that
  says "Your translation will appear here..."
- They didn't know where to start, so I added placeholder text in the input.
- The controls felt cramped on phones, so I added spacing and stacked the
  buttons on small screens.

## Accessibility

Lighthouse accessibility score: 100 (up from 87).

- Axe found low-contrast text and a logo with no `alt`. Fixed both.
- Keyboard testing found no visible focus on the theme switch. Added a focus
  ring.
- VoiceOver testing found that translations, loading, and errors weren't
  announced. Added an `aria-live` output and a screen-reader-only
  "Translating..." status.
- Language buttons use `aria-pressed`, so screen readers say which one is
  selected.

## Known limitations

- **API key in the browser.** Vite puts `VITE_` variables into the client
  bundle, so the key is visible. The fix is moving the Gemini call into a
  Netlify Function so the key stays on the server.
- **Prompt injection.** The instructions and the user's text are in one
  prompt. Moving the instructions into `systemInstruction` would lower that
  risk.
- **Free-tier errors.** The free Gemini tier can return 503 (model busy). The
  app should retry after a short wait and show a clearer message.
