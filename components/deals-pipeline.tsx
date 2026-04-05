"use client";

import { useEffect, useState } from "react";
import prisma from "@/lib/db";
import { Card } from "@/components/ui/card";

export function DealsPipeline() {
  const [deals, setDeals] = useState<any[]>([]);

  useEffect(() => {
    // Fetch deals grouped by stage
    const fetchDeals = async () => {
      // This would be a server action in production
      setDeals([]);
    };
    fetchDeals();
  }, []);

  const stages = ["Prospecto", "Propuesta", "Negociación", "Ganado"];

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm p-6">
      <h2 className="text-lg font-semibold text-white mb-6">Pipeline de Ventas</h2>
      <div className="grid grid-cols-4 gap-4">
        {stages.map((stage) => (
          <div key={stage} className="flex flex-col gap-3">
            <div className="text-xs font-medium text-zinc-400 uppercase">{stage}</div>
            <div className="space-y-2 min-h-96 bg-zinc-800/20 rounded-lg p-3">
              {/* Deal cards would go here */}
              <div className="text-xs text-zinc-600 text-center py-8">Sin deals</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}