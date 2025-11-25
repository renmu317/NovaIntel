import React from "react";
import { useI18n } from "./I18nProvider";

export const LanguageToggle: React.FC = () => {
  const { lang, setLang } = useI18n();

  const nextLang = lang === "zh-CN" ? "en-US" : "zh-CN";

  return (
    <button
      onClick={() => setLang(nextLang)}
      className="px-3 py-1 text-xs border rounded-full text-slate-700 hover:bg-slate-100"
    >
      {lang === "zh-CN" ? "中文 / EN" : "EN / 中文"}
    </button>
  );
};
