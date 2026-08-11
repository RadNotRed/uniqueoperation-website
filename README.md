# Unique Operation

A modern, fast, responsive website for Unique Operation (U-Op), a drone services and media agency based on Long Island, NY. The site highlights FAA Part 107 certified operations, standard aerial media, 360° interactive drone videography, action cameras, and inspection services.

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (Static Site Generation, View Transitions, Astro Components)
- **Runtime & Package Manager:** [Bun](https://bun.sh/) (Fast dependency installation and script execution)
- **Styling:** Vanilla CSS (Custom properties, fluid design tokens, clean color-scheme adaptations)
- **Tooling:** Prettier (code formatting), Husky & lint-staged (Git hooks automation)

## Key Features

- **Fluid Design System:** Custom HSL color palettes matching light and dark themes using `light-dark()` properties. No flash of unthemed content (FOUC prevention via inline cookie checks).
- **Smooth Client-Side Navigation:** Astro's `ClientRouter` provides instant transitions between pages while preserving header/footer states.
- **Immersive 360° Video Page:** A click-to-load WebGL video-sphere player with drag, touch, zoom, keyboard, fullscreen, and opt-in mobile motion controls, plus a YouTube fallback.
- **Custom Contact Questionnaire:** Custom-styled form that POSTs to a Google Form target endpoint via an invisible iframe to prevent redirection and bypass CORS boundaries. Includes premium real-time validation and a shake micro-animation for invalid fields.
- **Details Accordion FAQ:** Built using native HTML `<details>` and `<summary>` tags for pure CSS transition and accessibility.
- **Git Hooks Automation:** Automatically lint-stages and formats staged files using Prettier before every commit.

## Resources Used

- **Typography:** Google Fonts ([Outfit](https://fonts.google.com/specimen/Outfit) for display titles, [Inter](https://fonts.google.com/specimen/Inter) for readable body text).
- **Icons:** Custom SVG vector icons modeled on Lucide and optimized for responsive scaling.
- **Media Assets:** Custom high-resolution images generated via Google DeepMind's Imagen model depicting industrial mapping, indoor rock climbing gym flights, action GoPro videography, and winter aerial photography.
- **External Integration:** Google Forms (`/formResponse` backend entry) and YouTube 360 video spatial tracking services.

## 360° Video Setup

The custom player needs the original 2:1 equirectangular video; a YouTube watch
URL cannot be used as a direct video source. The deployed site defaults to the
version stored in the `uniqueoperation-media` Cloudflare R2 bucket. You can
override it with either of these options:

1. Add the video at `public/videos/drone-360.mp4` for local development. Large
   video files in this directory are ignored by Git.
2. Set `PUBLIC_360_VIDEO_URL` to a direct HTTPS MP4/WebM URL. Remote video hosts
   must allow cross-origin requests from the website domain.

Firefox and browsers without AV1 support use the lighter H.264 source. Override
it with `PUBLIC_360_COMPATIBLE_VIDEO_URL` when replacing that file.

For GitHub Pages, add `PUBLIC_360_VIDEO_URL` under **Settings → Secrets and
variables → Actions → Variables** only when replacing the current R2 video URL.
The R2 browser-access policy is stored at `config/r2-cors.json`.

## GitHub Pages Deployment

The site is fully static and can run on GitHub Pages. The included workflow at
`.github/workflows/deploy-pages.yml` builds and publishes the site on every push
to `main` or `master`, and it can also be started manually from the Actions tab.

With no URL configuration, the workflow automatically publishes to
`https://OWNER.github.io/REPOSITORY/` and prefixes all internal links with the
repository name.

Before the first deployment:

1. Open the repository's **Settings → Pages** and choose **GitHub Actions** as
   the source.
2. Push the repository to GitHub. Later pushes publish automatically.

When the real domain is ready, set the Actions repository variable
`PUBLIC_SITE_URL` to the complete URL, such as
`https://www.uniqueoperation.com`. The next deployment removes the repository
path prefix, updates canonical URLs, and adds the matching `CNAME` file. Then
configure that hostname under **Settings → Pages → Custom domain** and update
its DNS records.

## Development & Operations

To set up the project locally:

### 1. Install Dependencies

```bash
bun install
```

### 2. Run the Development Server

```bash
bun run dev
```

Open `http://localhost:4321` in your browser.

### 3. Check Code Formatting (Linting)

```bash
bun run lint
```

### 4. Format the Codebase

```bash
bun run format
```

### 5. Build for Production

```bash
bun run build
```

The static files will be output to the `dist/` directory.

### 6. Preview Production Build Locally

```bash
bun run preview
```

## VS Code Recommended Extensions

When opening this project in VS Code, install the recommended workspace extensions for full syntax highlighting and formatting support:

- **Astro** (`astro-build.astro-vscode`)
- **Prettier** (`esbenp.prettier-vscode`)
