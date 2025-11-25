import React from "react";

type RouteKey = "landing" | "home" | "pricing" | "products";

interface AppSidebarProps {
  current: RouteKey;
  onNavigate: (key: RouteKey) => void;
}

const navItems: { key: RouteKey; label: string }[] = [
  { key: "home", label: "总览 Home" },
  { key: "pricing", label: "AI 动态定价" },
  { key: "products", label: "商品管理" },
];

export const AppSidebar: React.FC<AppSidebarProps> = ({
  current,
  onNavigate,
}) => {
  return (
    <aside className="w-56 border-r border-slate-200 bg-white flex flex-col">
      <div className="h-14 flex items-center justify-center font-bold text-slate-900 border-b">
        SAMS2
      </div>
      <nav className="flex-1 p-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className={`w-full text-left px-3 py-2 rounded-md text-sm ${
              current === item.key
                ? "bg-slate-900 text-white"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="p-2 text-xs text-slate-400 border-t">
        v0.1 · Frontend Only
      </div>
    </aside>
  );
};

