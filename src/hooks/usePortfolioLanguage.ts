"use client";

import { useSyncExternalStore } from "react";
import type { Language } from "@/data/portfolio";

const key = "khaled-portfolio-language";
const changeEvent = "khaled-portfolio-language-change";
let fallbackLanguage: Language = "en";

function getLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(key);
    return saved === "en" || saved === "fr" ? saved : fallbackLanguage;
  } catch {
    return fallbackLanguage;
  }
}

function getServerLanguage(): Language {
  return "en";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}

function setLanguage(language: Language) {
  fallbackLanguage = language;
  try {
    window.localStorage.setItem(key, language);
  } catch {
    // Keep the selection in memory when browser storage is disabled.
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function usePortfolioLanguage() {
  const language = useSyncExternalStore(subscribe, getLanguage, getServerLanguage);
  return [language, setLanguage] as const;
}
