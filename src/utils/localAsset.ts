/**
 * Resolve a file from /public for both the extension and the web app.
 * Extension: chrome.runtime.getURL. Web: Vite BASE_URL (works with relative `./` deploys).
 */
export function localAsset(path: string): string {
  const clean = path.replace(/^\//, '');
  const chromeApi = (globalThis as {
    chrome?: { runtime?: { getURL?: (p: string) => string } };
  }).chrome;

  if (chromeApi?.runtime?.getURL) {
    try {
      return chromeApi.runtime.getURL(`/${clean}`);
    } catch {
      // Not running as an extension page.
    }
  }

  const base = import.meta.env.BASE_URL || './';
  return `${base}${clean}`;
}
