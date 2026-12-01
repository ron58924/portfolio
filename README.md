# Portfolio

Personal portfolio of Natthaphon Wutthiphok, built with React, TypeScript, and Vite.

## Edit the content

All text, links, and projects live in `src/data.ts`.

Put these files in `public/`:

- `photo.jpg` – your photo (portrait, 3:4)
- `resume.pdf` – your resume exported from Overleaf
- `projects/mut-bus.png` and `projects/beat-license.png` – project screenshots (16:10 works best)

If a screenshot is missing, the site shows a plain placeholder with the project name.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Push to GitHub, then import the repo on Vercel with the **Vite** preset.

## Sounds

The sound button in the navbar turns on retro 8-bit hover and click sounds. They are generated in code (`src/sound.ts`), so there are no audio files. To use your own files, put them in `public/sounds/` and set the paths in `CUSTOM_FILES` at the top of `src/sound.ts`.
