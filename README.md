# Garnier Skincare Collection

A modern, responsive single-page skincare showcase created as an original college project. Product data is stored locally, all imagery is included in the repository, and the project has no backend or external API dependencies.

## Features

- Responsive desktop, tablet, and mobile layouts
- Product category filtering
- Accessible product detail modals with usage information
- Smooth anchor navigation and mobile menu
- Functional newsletter interaction (frontend demonstration only)
- Local product imagery and GitHub Pages-compatible relative paths

## Run locally

1. Open the project folder in Visual Studio Code.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start Vite:
   ```bash
   pnpm dev
   ```
4. Open the local URL shown in the terminal.

## Production build

```bash
pnpm build
```

The production files are generated in `dist/`.

## Deploy to GitHub Pages

The included `.github/workflows/deploy-pages.yml` workflow builds and publishes the website automatically.

1. Push the project to the repository's `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish.
5. Refresh the Pages URL. For a repository named `skin`, it will look like `https://USERNAME.github.io/skin/`.

Vite uses `base: './'`, and the site is a single page with anchor navigation, so it works correctly from a repository subpath without route fallback errors.

## Project structure

```text
public/images/       Local product photography
src/App.tsx          UI, interactions, and local product data
src/index.css        Responsive styles and animations
src/main.tsx         React entry point
vite.config.ts       Vite and Tailwind configuration
```

This is an educational concept and is not an official Garnier website.
