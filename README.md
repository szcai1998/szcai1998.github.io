# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

## Architecture & Deployment

This project uses a dual-deployment strategy. Understanding the branch structure is key to managing your deployments.

### Branch Structure

*   `main` (The **Source** Branch):
    *   Contains the actual source code (React, TypeScript, Vite config).
    *   **Action**: You should validly commit and push your changes here.
    *   **Vercel**: Deploys automatically from this branch.
    
*   `gh-pages` (The **Build** Branch):
    *   Contains only the *compiled* static files (HTML, CSS, JS bundles).
    *   **DO NOT EDIT MANUALLY**. This branch is automatically overwritten by the GitHub Action whenever you push to `main`.
    *   **GitHub Pages**: Serves the website from this branch.

### Deployment Pipelines

1.  **Vercel (Recommended)**
    *   **Source**: `main` branch.
    *   **Command**: `npm run build` (runs `vite build`).
    *   **Configuration**: The `vercel.json` file ensures Vercel *ignores* the `gh-pages` branch to prevent build errors.

2.  **GitHub Pages**
    *   **Source**: `gh-pages` branch.
    *   **Process**: 
        1. You push code to `main`.
        2. GitHub Action (`.github/workflows/deploy.yml`) builds the project.
        3. The action pushes the result to the `gh-pages` branch.
        4. GitHub Pages serves that static content.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

## Future Steps

Here is a roadmap of potential improvements to elevate the AIvise website:

### Content & Feature Enhancements
- **Blog / Articles Section:** Establish thought leadership and improve SEO by writing articles about AI trends, tutorials, and case studies.
- **Headless CMS Integration:** Manage content like blog posts or product details dynamically using a headless CMS (e.g., Contentful, Sanity), allowing for updates without changing code.
- **Functional Contact Form:** Implement a service like EmailJS or Formspree to make the contact form fully functional and deliver inquiries to your email.
- **SEO Optimization:** Use a library like `react-helmet` to manage page titles and meta descriptions, improving search engine visibility.

### Advanced Aesthetics & User Experience
- **3D Interactive Elements:** For a cutting-edge feel, incorporate 3D models or animations using `react-three-fiber`. Imagine a rotating 3D logo or abstract data visualizations.
- **Advanced Animations:** Utilize a library like `Framer Motion` to add sophisticated page transitions and micro-interactions that make the site feel more alive.
- **Custom Branded Graphics:** Replace placeholder images and icons with a unique, professionally designed set that reflects the AIvise brand identity.

### Interactivity
- **Interactive Product Demos:** Create small, web-based demos for each product to allow users to experience their value firsthand.
- **Live Chat / Chatbot:** Integrate a chatbot to answer frequently asked questions and engage visitors in real-time.

### Technical & Performance
- **Code Splitting & Lazy Loading:** Further optimize load times by lazy-loading components and images that are not immediately visible.
- **Comprehensive Testing:** Add a robust testing suite with `Vitest` and `React Testing Library` for unit tests and `Cypress` for end-to-end tests to ensure long-term reliability.
```
