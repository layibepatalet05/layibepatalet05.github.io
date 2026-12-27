import type { Localized } from '../lib/types';
import { securityTools } from './skills';

export type LearningItem = { name: string; note: Localized };

/**
 * "Currently learning" — derived from the security tools marked `studied`
 * ("Studied / currently developing") in skills.ts, so the two stay in sync.
 * ➜ To add a topic that is not a tool (a certification you are preparing, a course…),
 *   append it to `extraLearning` below.
 */
export const extraLearning: LearningItem[] = [];

export const learningItems: LearningItem[] = [
  ...securityTools.filter((t) => t.level === 'studied').map(({ name, note }) => ({ name, note })),
  ...extraLearning,
];
