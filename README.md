# spectraVal.github.io

Personal CV website for Muhamad Rival Maulana, live at https://spectraval.github.io.

Built with React, Vite and Tailwind CSS. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing content

Page text lives in `src/content/en.js` (English, default) and `src/content/id.js` (Indonesian, shown at `?lang=id`). Keep both files in the same shape. Names, links and tech lists shared by both languages are in `src/content/shared.js`.

To update what you are working on now, change `hero.now` in both language files.

Projects: their text is under `work.projects` in both language files. Which ones show on the home page (featured, selected, more) and how `/projects/` groups them is set in `workLayout` in `src/content/shared.js`.

Design rules (palette, type, components) are in `DESIGN.md`.

## Local development

```bash
npm install
npm run dev      # dev server
npm run build    # production build into dist/
npm run preview  # preview the build
```
