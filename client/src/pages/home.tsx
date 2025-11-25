import React from "react";
import { useI18n } from "../components/I18nProvider";

export const HomePage: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{t("page.home.title")}</h2>
      <p className="text-sm text-slate-600">
        这里将来是 CEO / 店长总览仪表板（营收、利润、库存、会员、AI 建议）。
      </p>
    </div>
  );
};
