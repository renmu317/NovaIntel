export type Lang = "zh-CN" | "en-US";

type Dict = Record<string, string>;

export const translations: Record<Lang, Dict> = {
  "zh-CN": {
    "page.landing.title": "SAMS2 超市 AI 管理系统",
    "page.landing.subtitle": "用 AI 帮你算价格、算补货、算利润。",
    "page.home.title": "运营总览",
    "page.pricing.title": "AI 动态定价",
    "page.products.title": "商品管理",
  },
  "en-US": {
    "page.landing.title": "SAMS2 Supermarket AI Management System",
    "page.landing.subtitle":
      "Use AI to optimize pricing, replenishment, and profit.",
    "page.home.title": "Operations Overview",
    "page.pricing.title": "AI Dynamic Pricing",
    "page.products.title": "Product Management",
  },
};
