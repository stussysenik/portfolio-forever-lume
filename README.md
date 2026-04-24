<div align="center">

# Portfolio Forever — Lume Edition

![Screenshot](docs/screenshot.png)

Personal portfolio rebuilt with **Lume** on the **Deno** runtime. Terminal-inspired aesthetics, fully interactive, zero runtime dependencies.

</div>

---

## Table of Contents

- [Why It Exists](#why-it-exists)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Themes & Fonts](#themes--fonts)
- [Interactive Features](#interactive-features)
- [Deployment](#deployment)
- [License](#license)

---

## Why It Exists

The original **portfolio-forever** was built on SvelteKit with a heavy toolchain (Vite, Convex, Playwright, Vitest, Storybook, etc.). While powerful, it carried significant complexity for what is fundamentally a content-driven static site.

This Lume edition exists to:

1. **Simplify the stack** — Replace 1000+ lines of framework code with a pure static site generator.
2. **Own the runtime** — Deno is the only dependency. No `node_modules`, no lockfile conflicts, no bundler sprawl.
3. **Preserve the power** — All interactive features (theme switching, command palette, terminal emulator) are implemented in vanilla JS. The site works without JavaScript and progressively enhances.
4. **Deploy anywhere** — Static HTML/CSS/JS means any host (Deno Deploy, Vercel, Netlify, GitHub Pages, S3) with zero vendor lock-in.
5. **Speed** — Build time is under 100ms. The entire site is ~50KB gzipped.

The philosophy is **intentional minimalism**: remove everything that isn't essential, then obsessively refine what remains.

---

## How It Works

### Build Pipeline

```
.vto templates  →  Lume (Deno)  →  _site/
     ↓                ↓                ↓
  Vento engine    Data merging      Static HTML
  Layouts         CSS/JS copy       Ready to deploy
```

1. **Vento templates** (`*.vto`) are parsed by Lume's Vento plugin.
2. **Data** from `_data.ts` is injected into every template as global variables.
3. **Layouts** in `_includes/layouts/base.vto` wrap all pages with shared nav, footer, and interactive shell.
4. **Static assets** (`styles.css`, `script.js`, `favicon.ico`) are copied to `_site/`.
5. The result is a directory of plain HTML files ready for any static host.

### Design System

All styling is in a single `styles.css` file using **CSS custom properties** (design tokens). Themes are toggled by setting a `data-theme` attribute on the `<html>` element, which swaps the token values. No CSS-in-JS, no build step for styles.

### Interactivity

All JavaScript lives in `script.js` and is vanilla DOM API:

- **Theme/Font switching** — Cycles through arrays, persists to `localStorage`.
- **Command palette** — Keydown listeners, input filtering, vim-style `g w` navigation.
- **Terminal emulator** — Input capture, command dispatch map, DOM output appending.

No frameworks. No build step. No hydration overhead.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Deno 2.x |
| SSG | Lume 3.2.4 |
| Templating | Vento |
| Styling | Vanilla CSS (custom properties) |
| Interactivity | Vanilla JS |
| Fonts | Google Fonts (Inter, JetBrains Mono, Crimson Pro, Space Grotesk, IBM Plex Mono) |
| Deploy | Deno Deploy |

---

## Installation

### Prerequisites

- [Deno](https://deno.land/) — `curl -fsSL https://deno.land/install.sh | sh`

### Quick Install

**macOS / Linux:**

```bash
cd lume-portfolio-forever
chmod +x install.sh
./install.sh
```

**Windows:**

```cmd
install.bat
```

### Manual Install

```bash
# Install Lume CLI
deno install -A -f -g -n lume https://deno.land/x/lume/cli.ts

# Build the site
lume

# Start dev server
lume --serve
```

---

## Usage

### Development

```bash
lume --serve       # Dev server with live reload (default :3000)
lume --serve -p 8080  # Custom port
```

### Build

```bash
lume               # Build into ./_site/
```

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `T` | Cycle theme |
| `F` | Cycle font |
| `?` or `/` | Open command palette |
| `Esc` | Close command palette |
| `g w` | Go to works (via palette) |
| `g c` | Go to CV (via palette) |
| `g t` | Go to talks (via palette) |
| `g p` | Go to process (via palette) |
| `g x` | Go to terminal (via palette) |

### Terminal Commands

| Command | Description |
|---------|-------------|
| `help` | Show all commands |
| `whoami` | Profile info |
| `works` | List recent works |
| `skills` | Skills matrix |
| `contact` | Contact info |
| `theme` | Cycle theme |
| `font` | Cycle font |
| `clear` | Clear terminal |
| `neofetch` | System info |

---

## Project Structure

```
lume-portfolio-forever/
├── _config.ts              # Lume configuration
├── _data.ts                # Global data (profile, works, CV, skills, process)
├── _includes/
│   └── layouts/
│       └── base.vto        # Base layout (nav, footer, command palette)
├── index.vto               # Homepage
├── works.vto               # Works list
├── cv.vto                  # Curriculum vitae
├── process.vto             # Process + tool stack
├── talks.vto               # Talks & interviews
├── terminal.vto            # Interactive CLI
├── styles.css              # Design system (~650 lines)
├── script.js               # Interactivity layer
├── install.sh              # macOS/Linux install script
├── install.bat             # Windows install script
├── docs/
│   └── screenshot.png      # Preview image
├── favicon.ico
└── robots.txt
```

---

## Themes & Fonts

### Themes

| Theme | Description |
|-------|-------------|
| `minimal` | Default — warm off-white, ink-dark text |
| `bw` | Japanese craft — outlines as structure, warm paper |
| `terminal` | Dark mode — electric green accent, pure black |
| `darkroom` | Reference dark — purple accent, deep blacks |
| `accessible` | WCAG AAA — maximum contrast, pure black on white |

### Fonts

| Font | Vibe |
|------|------|
| `sans` (Inter) | Clean, modern default |
| `mono` (JetBrains Mono) | Terminal, technical |
| `serif` (Crimson Pro) | Editorial, literary |
| `grotesk` (Space Grotesk) | Swiss, geometric |
| `ibm` (IBM Plex Mono) | Corporate, precise |

---

## Interactive Features

- **Theme switcher** — 5 themes, persisted to `localStorage`
- **Font switcher** — 5 font families, persisted to `localStorage`
- **Command palette** — Vim-style key sequences, fuzzy-ish navigation
- **Terminal emulator** — Functional shell with command history
- **Progressive enhancement** — Site works fully without JavaScript; JS only adds convenience

---

## Deployment

The site is deployed to **Deno Deploy** automatically via GitHub Actions on every push to `master`.

**Deploy URL:** `https://portfolio-forever-lume.deno.dev`

### Automatic (GitHub Actions)

1. Go to **Settings → Secrets and variables → Actions** in your GitHub repo.
2. Add a new repository secret named `DENO_DEPLOY_TOKEN`.
   - Get your token from [dash.deno.com/account#tokens](https://dash.deno.com/account#tokens).
3. Push to `master`. The workflow in `.github/workflows/deploy.yml` will build and deploy automatically.

### Manual

```bash
# Build
lume

# Deploy with deployctl
deno install -g -A jsr:@deno/deployctl
deployctl deploy --prod --project=portfolio-forever-lume --entrypoint=serve.ts --include=serve.ts --include=_site
```

### Other Hosts

Because this generates plain static HTML, you can also upload the `_site/` directory to **Vercel**, **Netlify**, **Cloudflare Pages**, **S3**, **GitHub Pages**, or any static host.

---

## License

Private project. All rights reserved.

---

<div align="center">

Built with **Lume** + **Deno** · Ed. 01 · 2026

</div>
