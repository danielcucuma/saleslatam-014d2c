import { FileText, Download } from "lucide-react";

export function RecentInvoices() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm p-6">
      <h2 className="text-lg font-semibold text-white mb-6">Facturas Recientes</h2>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/30 hover:bg-zinc-800/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-violet-400" />
              <div className="text-sm">
                <p className="font-medium text-white">INV-{1000 + i}</p>
                <p className="text-xs text-zinc-500">Hace 2 días</p>
              </div>
            </div>
            <button className="p-1 hover:bg-zinc-700 rounded transition-colors">
              <Download className="w-4 h-4 text-zinc-400" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}