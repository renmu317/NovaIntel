import React, { useState } from "react";
import { AppSidebar } from "./components/app-sidebar";
import { I18nProvider } from "./components/I18nProvider";
import { LanguageToggle } from "./components/LanguageToggle";
import { HomePage } from "./pages/home";
import { LandingPage } from "./pages/landing";
import { PricingPage } from "./pages/AI/pricing";
import  ProductsPage  from "./pages/Management/products";

type RouteKey = "landing" | "home" | "pricing" | "products";

export default function App() {
  const [route, setRoute] = useState<RouteKey>("landing");

  const renderPage = () => {
    switch (route) {
      case "landing":
        return <LandingPage onEnter={() => setRoute("home")} />;
      case "home":
        return <HomePage />;
      case "pricing":
        return <PricingPage />;
      case "products":
        return <ProductsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <I18nProvider>
      <div className="min-h-screen flex bg-slate-50">
        {/* 左侧 Sidebar */}
        <AppSidebar
          current={route}
          onNavigate={(key) => setRoute(key as RouteKey)}
        />

        {/* 右侧主内容区域 */}
        <div className="flex-1 flex flex-col">
          {/* 顶部栏 */}
          <header className="h-14 px-4 border-b border-slate-200 flex items-center justify-between bg-white">
            <div className="font-semibold text-slate-800">SAMS2 超市 AI 管理系统</div>
            <LanguageToggle />
          </header>

          {/* 页面内容 */}
          <main className="flex-1 p-4">{renderPage()}</main>
        </div>
      </div>
    </I18nProvider>
  );
}
