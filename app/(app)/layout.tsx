import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { MainNav } from "@/components/main-nav";
import { UserMenu } from "@/components/user-menu";
import { Bell, Search } from "lucide-react";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <div className="flex h-screen bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 border-r border-zinc-800 flex flex-col bg-zinc-950/50 backdrop-blur-sm">
        <div className="px-5 py-6 border-b border-zinc-800">
          <h1 className="font-bold text-lg tracking-tight text-white">SalesPulse</h1>
          <p className="text-xs text-zinc-500 mt-1">LATAM Edition</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          <MainNav />
        </div>
        <div className="border-t border-zinc-800 p-4">
          <UserMenu user={session.user} />
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-500" />
            <input placeholder="Buscar clientes, deals..." className="bg-transparent text-sm placeholder-zinc-600 outline-none w-full" />
          </div>
          <button className="p-2 hover:bg-zinc-900 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-zinc-400" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}