"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { path: "/dashboard", name: "Dashboard", icon: LayoutDashboard },
  { path: "/deals", name: "Pipeline", icon: TrendingUp },
  { path: "/companies", name: "Clientes", icon: Users },
  { path: "/invoices", name: "Facturas", icon: FileText },
  { path: "/reports", name: "Reportes", icon: BarChart3 },
  { path: "/settings", name: "Configuración", icon: Settings },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname.startsWith(item.path);
        const Icon = item.icon;

        return (
          <Link
            key={item.path}
            href={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              "hover:bg-zinc-800/50 active:scale-95",
              isActive
                ? "bg-violet-500/10 text-violet-300 border border-violet-500/20"
                : "text-zinc-400 hover:text-zinc-300"
            )}
          >
            <Icon className="w-4 h-4" />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}