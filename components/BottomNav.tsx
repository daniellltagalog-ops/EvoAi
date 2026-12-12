// components/BottomNav.tsx - 5 tabs, pareha sa imong pic + Grocery
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const path = usePathname();

  const tabs = [
    { name: "Home", href: "/", icon: "🏠" },
    { name: "Stats", href: "/wallet", icon: "📊" },
    { name: "Cards", href: "/wallet", icon: "💳" },
    { name: "Grocery", href: "/grocery", icon: "🛒" },
    { name: "Profile", href: "/wallet", icon: "👤" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white flex justify-around py-3 border-t shadow-lg z-50">
      {tabs.map((t) => (
        <Link
          key={t.name}
          href={t.href}
          className={`flex flex-col items-center text-[11px] font-medium ${
            path === t.href ? "text-[#00B686]" : "text-gray-400"
          }`}
        >
          <span className="text-[22px]">{t.icon}</span>
          {t.name}
        </Link>
      ))}
    </div>
  );
}