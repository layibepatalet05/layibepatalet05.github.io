export type Lang = 'en' | 'fr';

/** A string available in both languages. */
export type Localized = { en: string; fr: string };

/** A list of strings available in both languages. */
export type LocalizedList = { en: string[]; fr: string[] };

/** Plain strings are language-neutral (product names, technologies…). */
export type Text = string | Localized;
