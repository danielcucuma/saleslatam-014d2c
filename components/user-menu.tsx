"use client";

import { signOut } from "@/lib/auth-client";
import { LogOut, User } from "lucide-react";

export function UserMenu({ user }: { user: any }) {
  const initials = user.name
    ?.split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) ?? "?";

  return (
    <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-zinc-800/50 cursor-pointer transition-colors group">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
        {initials}
      </div>
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-xs font-medium text-white truncate">{user.name}</span>
        <span className="text-xs text-zinc-500 truncate">{user.email}</span>
      </div>
      <button
        onClick={() => signOut()}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-zinc-700 rounded"
      >
        <LogOut className="w-3.5 h-3.5 text-zinc-400" />
      </button>
    </div>
  );
}