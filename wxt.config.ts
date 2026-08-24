import { defineConfig } from 'wxt';
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

function copyPdfjsAssets() {
  const dest = resolve('public/pdfjs');
  const copies: Array<[string, string]> = [
    ['node_modules/pdfjs-dist/cmaps', 'cmaps'],
    ['node_modules/pdfjs-dist/standard_fonts', 'standard_fonts'],
    ['node_modules/pdfjs-dist/wasm', 'wasm'],
  ];
  mkdirSync(dest, { recursive: true });
  for (const [srcRel, name] of copies) {
    const src = resolve(srcRel);
    if (existsSync(src)) cpSync(src, resolve(dest, name), { recursive: true });
  }
}

copyPdfjsAssets();

export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'PDF Toolkit',
    description: 'Offline PDF, image, convert and security tools. All processing stays on your device.',
    version: '1.1.0',
    permissions: ['storage', 'downloads'],
    host_permissions: [],
    optional_host_permissions: [],
    content_security_policy: {
      extension_pages:
        "script-src 'self' 'wasm-unsafe-eval'; object-src 'self'; connect-src 'self' blob: data:; img-src 'self' blob: data:; font-src 'self'; style-src 'self' 'unsafe-inline'; default-src 'self'",
    },
    action: {
      default_title: 'PDF Toolkit',
    },
    browser_specific_settings: {
      gecko: {
        id: 'pdf-toolkit@local',
        strict_min_version: '109.0',
      },
    },
  },
});
