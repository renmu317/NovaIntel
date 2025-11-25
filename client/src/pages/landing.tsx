import React from "react";
import { useI18n } from "../components/I18nProvider";

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const { t } = useI18n();

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-2">{t("page.landing.title")}</h1>
      <p className="text-slate-600 mb-6">{t("page.landing.subtitle")}</p>
      <button
        onClick={onEnter}
        className="px-4 py-2 rounded-md bg-slate-900 text-white text-sm"
      >
        进入系统 / Enter
      </button>
    </div>
  );
};
