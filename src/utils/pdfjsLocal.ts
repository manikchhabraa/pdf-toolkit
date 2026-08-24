import * as pdfjsLib from 'pdfjs-dist';
import { localAsset } from './localAsset';

/**
 * Point PDF.js at the worker bundled with the extension / web app.
 * Never use a CDN worker — that would fetch code (and leak usage) over the network.
 */
export function setupPdfjsWorker(): void {
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString();
}

function localPdfjsBase(): string {
  return localAsset('pdfjs/');
}

/**
 * Character maps and standard fonts shipped in public/pdfjs (copied from pdfjs-dist).
 * Used only for local rendering — no remote font/cmap downloads.
 */
export function getLocalPdfjsDocOptions() {
  const base = localPdfjsBase();
  return {
    cMapUrl: `${base}cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${base}standard_fonts/`,
    verbosity: 0 as const,
  };
}
