/**
 * Resolves a file stored in /public against the deployment base path,
 * so the same data works on localhost and on GitHub Pages.
 *   asset('cv/Layibe_Patalet_CV.pdf') -> '/cv/Layibe_Patalet_CV.pdf' or '/repo/cv/...'
 */
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
