import { pageHref } from './router';

/** Case studies live on the Projects page: #/work/<slug>. */
export const PROJECT_HASH_PREFIX = '#/work/';

/** Opens a project case study from anywhere: openProject('ai-intrusion-detection'). */
export function openProject(slug: string) {
  window.location.hash = pageHref('work', slug).slice(1);
}
