# PDF Toolkit

Offline PDF, image, Office, and text tools. Files stay on this device. No account. No analytics. No server.

Two ways to run:

1. **Browser extension** — Chrome / Edge / Brave / Firefox
2. **Web app** — any phone, tablet, or desktop browser (static files, still 100% client-side)

## What it does

- **PDF:** merge, split, compress, crop, sign, fill forms, watermark, lock/unlock, compare, repair, view
- **Convert:** PDF ⇄ image, Word ⇄ PDF, SVG ⇄ image, Excel ⇄ CSV/JSON, media extract, image formats
- **Image:** compress, crop/resize, watermark, blur, background remove (color-click, not cloud AI)
- **Security:** strip metadata, hash, compare, AES-256 encrypt, password generate, shred in memory
- **Text:** clean, inspect, extract, diff, JSON, Base64, Markdown

## Prerequisites

Node 20+ (22 recommended):

```bash
nvm use 22
npm install
```

`npm install` is the only step that needs the network (downloads packages onto this machine).

---

## Web app (any device)

Local:

```bash
npm run dev:web
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build:web
npm run preview:web
```

Static output: `dist-web/`. Hash routes (`#/pdf/merge`) so any static host works with no server rewrite.

### Deploy

| Host | What to do |
|------|------------|
| **Vercel** | Import repo. `vercel.json` already sets build + `dist-web`. |
| **Netlify** | Import repo. `netlify.toml` already sets build + `dist-web`. |
| **GitHub Pages** | Push to `main`. Workflow `.github/workflows/deploy-web.yml` builds and publishes. Enable **Settings → Pages → GitHub Actions**. |
| **Docker** | `docker build -t pdf-toolkit .` then `docker run -p 8080:80 pdf-toolkit` |
| **Any static host / S3 / nginx** | Upload `dist-web/`. `base` is `./` so a subfolder works. |

Hosting only serves HTML/JS/CSS. Processing still runs in the visitor's browser. Files are not uploaded to your host.

---

## Browser extension

```bash
npm run build
```

Chrome: `chrome://extensions` → Developer mode → Load unpacked → `.output/chrome-mv3`.

### Permissions

- `storage` — local UI prefs on this device
- `downloads` — Save As for processed files

No host permissions. CSP blocks remote `connect-src`.

---

## Privacy

See [PRIVACY.md](PRIVACY.md). No telemetry. No file upload.

## Develop (extension)

```bash
npm run dev
```
