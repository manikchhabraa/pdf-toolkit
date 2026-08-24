# Privacy Policy for PDF Toolkit

**Effective Date:** August 2026

PDF Toolkit is a local-only browser extension **and** static web app. It has no backend and does not send your files or usage data to any server.

The web build is still client-side: a host (Vercel, Netlify, GitHub Pages, Docker) only serves the HTML/JS/CSS. Your files are processed in the browser on your device, not on that host.

## 1. Zero collection

The extension does not collect, store remotely, share, or transmit personal data, files, or analytics.

## 2. Local processing

PDF, image, Office, and text operations run in the browser on this device.

- Files are not uploaded to cloud services.
- There is no account or remote workspace.
- An internet connection is not required after the extension is built and loaded.

## 3. Permissions

- **`storage`**: local UI preferences only (for example tool mode). Never sent off-device.
- **`downloads`**: save processed files back to your disk via the browser Save As dialog.

There are no host permissions and no content scripts on websites.

## 4. What was removed from the original source

The original AirGapKit tree included optional remote loads (Google Fonts, pdf.js CDN workers/cmaps, leftover Tesseract OCR host permissions). This build removes those paths and blocks remote connections in the extension CSP.

## 5. Local console messages

Some tools write errors to the browser DevTools console on this machine. Those messages stay in the local console and are not shipped to a logging service.

## 6. Contact

This is a personal offline build. There is no telemetry endpoint and no support server.
