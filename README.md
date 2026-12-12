<p align="center">
  <img src="public/assets/banner.png" alt="Destiny Flair Collection: complete list of emblems and shaders and how to obtain them" width="100%" />
</p>

<p align="center">
  <a href="https://destiny-flair-collection.vercel.app/"><strong>Live site</strong></a>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-7f97ae?style=flat-square&logo=react&logoColor=white&labelColor=3a4757" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6-7f97ae?style=flat-square&logo=typescript&logoColor=white&labelColor=3a4757" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-7f97ae?style=flat-square&logo=vite&logoColor=white&labelColor=3a4757" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-7f97ae?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=3a4757" />
</p>

---

## About

Destiny Flair Collection is a web app for browsing every shader and emblem in Destiny 1 and finding out how to obtain each one. Item data comes from the Destiny 1 manifest provided through the Bungie API.

## Features

- **Shader catalog:** every Destiny 1 shader, shown with its in-game icon.
- **Emblem catalog:** every Destiny 1 emblem, shown with its icon. Hovering an emblem reveals its banner, as in the game.
- **Acquisition details:** each item's tooltip explains how to obtain it and whether it can still be acquired.
- **Paginated browsing:** large collections are split into pages for faster navigation.
- **Switch between catalogs:** move between shaders and emblems without leaving the app.

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="public/assets/screenshots/1.png" alt="Home page" width="100%" />
    </td>
    <td width="50%">
      <img src="public/assets/screenshots/2.png" alt="Emblem catalog" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="public/assets/screenshots/3.png" alt="Emblem tooltip" width="100%" />
    </td>
    <td width="50%">
      <img src="public/assets/screenshots/4.png" alt="Shader catalog" width="100%" />
    </td>
  </tr>
</table>

## Technologies

| Area            | Tools                                |
| --------------- | ------------------------------------ |
| UI              | React 19, TypeScript                 |
| Build tooling   | Vite, `@vitejs/plugin-react`         |
| Styling         | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animation       | Framer Motion                        |
| Analytics       | Vercel Analytics                     |
| Linting         | ESLint, `typescript-eslint`          |
| Data scripts    | Node.js (see `scripts/`), `adm-zip`  |
| Package manager | pnpm                                 |
| Hosting         | Vercel                               |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **22.5 or newer**
- [pnpm](https://pnpm.io/)
- A [Bungie API key](https://www.bungie.net/en/Application) (required for data scripts)

### Installation

```bash
git clone https://github.com/sebastian-fraga/destiny-flair-collection.git
cd destiny-flair-collection
pnpm install
```

### Environment variables

Create a `.env` file in the project root and add your Bungie API key:

```env
BUNGIE_API_KEY=your_api_key
```

The API key is required by scripts that interact with the Bungie API. It is not needed to run the application.

### Development

```bash
pnpm dev
```

Vite prints the local URL in the terminal, usually `http://localhost:5173`.

## Data Generation

The catalog data is generated from the Destiny 1 manifest provided by Bungie. The scripts in `scripts/` are numbered to indicate the intended execution order.

Run the following steps whenever you need to update the catalog data.

### 00 — Get Manifest

Check the current Destiny manifest using the Bungie API.

```bash
pnpm get:manifest
```

This step is optional and can be used to check the latest manifest information.

### 01 — Download Database

Download and extract the manifest database for the selected language.

```bash
pnpm download:database
```

The default language is Spanish (`es`). To download another language:

```bash
pnpm download:database -- --en
pnpm download:database -- --pt-br
```

Databases are stored in `.cache/`.

### 02 — Generate Overrides

Generate or update the manual overrides for emblems and shaders.

```bash
pnpm generate:overrides -- --emblems --write
pnpm generate:overrides -- --shaders --write
```

Without `--write`, the script runs in dry-run mode and does not modify the override files.

To generate overrides for another language:

```bash
pnpm generate:overrides -- --emblems --en --write
pnpm generate:overrides -- --shaders --en --write
```

### 03 — Build Catalog Data

Generate the JSON files consumed by the application.

```bash
pnpm build:emblems
pnpm build:shaders
```

To build data for another language:

```bash
pnpm build:emblems -- --en
pnpm build:shaders -- --en
```

### 04 — Check Duplicated Order

Check for duplicated `order` values within each catalog section.

```bash
pnpm check:order -- --emblems
pnpm check:order -- --shaders
```

The script also supports language selection:

```bash
pnpm check:order -- --emblems --en
pnpm check:order -- --shaders --en
```

## Available Scripts

| Command                   | Description                              |
| ------------------------- | ---------------------------------------- |
| `pnpm dev`                | Start the Vite development server        |
| `pnpm build`              | Type-check and create a production build |
| `pnpm preview`            | Serve the production build locally       |
| `pnpm lint`               | Run ESLint across the project            |
| `pnpm get:manifest`       | Check the latest Destiny manifest        |
| `pnpm download:database`  | Download the manifest database           |
| `pnpm generate:overrides` | Generate or update manual overrides      |
| `pnpm build:emblems`      | Generate emblem catalog data             |
| `pnpm build:shaders`      | Generate shader catalog data             |
| `pnpm check:order`        | Check for duplicated item order values   |

## Project Structure

```text
.
├── public/             Static assets served as-is
├── scripts/            Numbered data generation scripts and utilities
├── src/                Application source (React + TypeScript)
├── .cache/             Downloaded manifest databases and cached images
├── .env                Bungie API key
├── index.html          App entry point
├── vite.config.ts      Vite configuration
├── eslint.config.js    ESLint configuration
├── tsconfig*.json      TypeScript configuration
└── package.json        Scripts and dependencies
```
