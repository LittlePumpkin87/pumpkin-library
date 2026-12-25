# 🎃 Pumpkin Library

![Angular](https://img.shields.io/badge/Angular-22.3-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font_Awesome_Free-7.2.0-538DD7?style=for-the-badge&logo=fontawesome&logoColor=white)
![Version](https://img.shields.io/github/v/release/LittlePumpkin87/pumpkin-library?label=version&color=orange&style=for-the-badge)

> Shared Angular components, color tokens and Sass mixins for my projects. An app installs it from a GitHub release, loads the default theme and overrides the colors it needs.

## Contents

- [Key Features & Technical Highlights](#key-features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Setup](#setup)
  - [Updates](#updates)
  - [Development](#development)
- [Project Structure](#project-structure)
- [Roadmap & To-Dos](#roadmap)
- [Documentation](#documentation)
- [Third-party licenses](#third-party-licenses)

<a id="key-features"></a>
## ✨ Key Features & Technical Highlights

- Standalone components, one entry point each (`pumpkin-library/icon`, `pumpkin-library/link`)
- 28 color tokens as CSS custom properties, with neutral defaults for light and dark
- Dark mode from the system setting or from `data-theme` on `<html>`
- Sass variables, typography and breakpoint mixins via `@use 'shared' as *;`
- Optional base styles (resets) via `@use 'shared/base';`
- Showcase app with every token, mixin and component, a color picker and a theme switch

<a id="getting-started"></a>
## 🚀 Getting Started

### Prerequisites

- Angular 22.3 or newer
- npm 12 blocks packages from a URL. Allow them for your own dependencies in `.npmrc`:

  ```
  allow-remote=root
  ```

### Installation

```bash
npm install https://github.com/LittlePumpkin87/pumpkin-library/releases/download/v<version>/pumpkin-library-<version>.tgz
```

### Setup

1. **`angular.json`**, under `build` → `options`. Paths are relative to the folder of `angular.json`.

   ```json
   "stylePreprocessorOptions": {
     "includePaths": ["node_modules/pumpkin-library"]
   },
   "styles": [
     "node_modules/pumpkin-library/shared/_fontawesome.scss",
     "src/styles.scss"
   ]
   ```

2. **Global stylesheet** (`src/styles.scss`): load the default theme and, optionally, the base styles, then override what differs. Light goes in `:root`, dark in `@include dark-mode`. When you change a color, also set its `text-on-…` partner, e.g. `--color-text-on-primary` for `--color-primary`.

   Load `shared/base` only here, not in component stylesheets, or the resets end up in every component. What it resets: [Base styles](docs/VARIABLES.md#base-styles).

   ```scss
   @use 'shared/theme';
   @use 'shared/base';
   @use 'shared' as *;

   :root {
     --color-primary: #3d2214;
     --color-text-on-primary: #faf6f0;
   }

   @include dark-mode {
     --color-primary: #e0c3ae;
     --color-text-on-primary: #1c1410;
   }

   body {
     background-color: var(--color-background-primary);
     color: var(--color-text-primary);
   }
   ```

3. **Component stylesheets:** `@use 'shared' as *;` gives access to all variables and mixins.
4. **Components:** import from the entry point, e.g. `import { LinkComponent } from 'pumpkin-library/link';`. Internal links need the Angular router.
5. **Theme switch (optional):** set `data-theme="dark"` or `"light"` on `<html>`. Without it, the system setting applies. With SSR, set it on the server, e.g. from a cookie.

All tokens, mixins, breakpoints and component inputs are listed in the showcase.

### Updates

A reusable workflow checks once a week for a new release. If there is one, it opens a pull request that raises the version in `package.json` and `package-lock.json`.

1. In the app, add `.github/workflows/library-update.yml`:

   ```yaml
   name: Library update

   on:
     schedule:
       - cron: '0 6 * * 1'
     workflow_dispatch:

   permissions:
     contents: write
     pull-requests: write

   jobs:
     update:
       uses: LittlePumpkin87/pumpkin-library/.github/workflows/update-check.yml@main
      #only set if project is not root
      #with:
        #workspace: <your-app-workspace>
        #directory: <your-app-directory>
   ```

   `workspace` is the npm workspace that has the library in `dependencies`. `directory` is the folder with that `package.json` if it is not the repository root, e.g. `directory: client`. Leave out `with:` if neither applies.

2. In the app repository: Settings → Actions → General → Workflow permissions → enable "Allow GitHub Actions to create and approve pull requests".

- The library must be listed under `dependencies` with the release URL.
- CI does not start on the bot's pull request. Close and reopen it to start it.
- In a public repository, GitHub disables scheduled workflows after 60 days without activity. Enable it again in the Actions tab.

### Development

Requires Node 24 and npm 12.2.2.

| Command | What it does |
|---|---|
| `npm ci` | Install dependencies |
| `npx ng serve showcase` | Start the showcase at `http://localhost:4200` |
| `npx ng build pumpkin-library` | Build the library into `dist/pumpkin-library` |

**Release:** raise `version` in `projects/pumpkin-library/package.json` and push to `main`. The release workflow builds the library and publishes `v<version>` with the `.tgz` as a GitHub release.

<a id="project-structure"></a>
## 📁 Project Structure

```
projects/
├── pumpkin-library/      # the library, shipped as the package
│   └── src/lib/
│       ├── icon/         # one folder and entry point per component
│       ├── link/
│       ├── interfaces/   # shared types (CTA, Icon, …)
│       └── shared/       # Sass: theme, variables, mixins, Font Awesome
└── showcase/             # demo app, not shipped
docs/                     # further documentation
```

<a id="roadmap"></a>
## 🛠️ Roadmap & To-Dos

- [x] Icon
- [x] Link
- [ ] Button
- [x] Card
- [ ] Card grid with pagination
- [x] Alert banner
- [ ] Modal
- [ ] Loading state
- [ ] Error page
- [ ] Hero
- [ ] TextBlock, TextImage
- [ ] Form field
- [ ] Number stepper

<a id="documentation"></a>
## 📖 Documentation

| File | Content |
|---|---|
| [`docs/COMPONENTS.md`](docs/COMPONENTS.md) | Inputs, variants and examples of all components |
| [`docs/VARIABLES.md`](docs/VARIABLES.md) | All colors, Sass variables, mixins, breakpoints, animations and base styles |
| [`projects/showcase/`](projects/showcase/) | All tokens, mixins, breakpoints and component inputs, live |
| Showcase (live) | `https://littlepumpkin87.github.io/pumpkin-library/` |
| [`.github/workflows/release.yml`](.github/workflows/release.yml) | Release on version change |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Showcase deploy to GitHub Pages |
| [`.github/workflows/update-check.yml`](.github/workflows/update-check.yml) | Weekly update check for apps |

## Third-party licenses

### Font Awesome Free

The icon component uses Font Awesome Free 7.2.0, Copyright Fonticons, Inc. (`https://fontawesome.com`). The web fonts and Sass sources are part of this repository in `projects/pumpkin-library/src/lib/shared/` and ship with the library package.

Font Awesome Free is licensed under CC BY 4.0 (icons), SIL OFL 1.1 (fonts) and MIT (code). The full license text is at `https://fontawesome.com/license/free`. Attribution is kept in the header comments of the included files; do not remove them.

Brand icons (`fab`) are trademarks of their respective owners. Use them only to refer to the company, product or service they represent.
