import React from "react";
import { useI18n } from "../../components/I18nProvider";

export const PricingPage: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{t("page.pricing.title")}</h2>
      <p className="text-sm text-slate-600">
        这里将来会对接 server/ai/pricingEngine.ts 的接口，展示：
        <br />
        • 成本、竞品价格、库存、销量等输入
        <br />
        • AI 推荐价格：最低 / 最优 / 最高
        <br />
        • 利润率 & 销量预测
      </p>
      <div className="mt-4 border rounded-lg p-4 bg-white">
        <p className="text-xs text-slate-500">
          当前为前端占位页面（stub），先把架构搭好，再逐步接入后端 API。
        </p>
      </div>
    </div>
  );
};
