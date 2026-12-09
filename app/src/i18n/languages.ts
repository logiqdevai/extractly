export const SUPPORTED_LANGUAGES = ["el", "en"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "el";
export const LANGUAGE_STORAGE_KEY = "extractly.language";
export const LANGUAGE_NAMES: Record<Language, string> = { el: "Ελληνικά", en: "English" };
/** BCP-47 locale for Intl formatting. */
export const LANGUAGE_LOCALES: Record<Language, string> = { el: "el-GR", en: "en-GB" };
