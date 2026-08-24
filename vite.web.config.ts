import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

function copyPdfjsAssets() {
  const dest = resolve(__dirname, 'public/pdfjs');
  const copies: Array<[string, string]> = [
    ['node_modules/pdfjs-dist/cmaps', 'cmaps'],
    ['node_modules/pdfjs-dist/standard_fonts', 'standard_fonts'],
    ['node_modules/pdfjs-dist/wasm', 'wasm'],
  ];
  mkdirSync(dest, { recursive: true });
  for (const [srcRel, name] of copies) {
    const src = resolve(__dirname, srcRel);
    if (existsSync(src)) cpSync(src, resolve(dest, name), { recursive: true });
  }
}

function pdfjsAssetsPlugin(): Plugin {
  return {
    name: 'copy-pdfjs-assets',
    buildStart() {
      copyPdfjsAssets();
    },
  };
}

function cspPlugin(): Plugin {
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'wasm-unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self' blob: data:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
  ].join('; ');

  return {
    name: 'inject-csp',
    transformIndexHtml(html, ctx) {
      if (ctx.server) return html;
      return html.replace(
        '<head>',
        `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`
      );
    },
  };
}

export default defineConfig({
  root: 'web',
  publicDir: resolve(__dirname, 'public'),
  base: './',
  plugins: [react(), pdfjsAssetsPlugin(), cspPlugin()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: resolve(__dirname, 'dist-web'),
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2022',
    chunkSizeWarningLimit: 4000,
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  preview: {
    port: 4173,
  },
});
