export type LangCode = "es" | "ko" | "fr";

export type SupportedLanguage = {
  name: string;
  code: LangCode;
  flag: string;
};

export const languages: SupportedLanguage[] = [
  { name: "Spanish", code: "es", flag: "🇪🇸" },
  { name: "Korean", code: "ko", flag: "🇰🇷" },
  { name: "French", code: "fr", flag: "🇫🇷" },
];
