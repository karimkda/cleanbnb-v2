"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { name: "Tableau de bord", href: "/" },
  { name: "Veille", href: "/veille" },
  { name: "Logements", href: "/logements" },
  { name: "Simulateur", href: "/simulateur" },
  { name: "Paramètres", href: "/parametres" },
];

export default function NavigationTabs() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[#E6DFD3] bg-[#FAF7F2]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#2B2218]">
            Clean BnB Service
          </span>
          <span className="ml-2 rounded-full border border-[#E6DFD3] bg-[#F5F2EC] px-2.5 py-0.5 text-xs font-medium text-[#B89B6A]">
            Intelligence · Hauts-de-France
          </span>
        </div>

        <nav className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#2B2218] text-[#FAF7F2]"
                    : "text-[#2B2218] hover:bg-[#F5F2EC]"
                }`}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
