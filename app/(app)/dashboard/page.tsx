import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import prisma from "@/lib/db";
import { StatCard } from "@/components/stat-card";
import { DealsPipeline } from "@/components/deals-pipeline";
import { RecentInvoices } from "@/components/recent-invoices";
import { TrendingUp, Users, DollarSign, FileText } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) return null;

  const [companies, deals, invoices] = await Promise.all([
    prisma.company.count({ where: { tenantId: session.user.id } }),
    prisma.deal.count({ where: { owner: { tenantId: session.user.id } } }),
    prisma.invoice.count({ where: { company: { tenantId: session.user.id } } }),
  ]);

  const totalMRR = await prisma.company.aggregate({
    where: { tenantId: session.user.id },
    _sum: { mrr: true },
  });

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-zinc-400 mt-1">Bienvenido de vuelta, {session.user.name}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="MRR Total" value={totalMRR._sum.mrr || 0} prefix="$" change={12.5} />
        <StatCard title="Clientes" value={companies} change={8.2} />
        <StatCard title="Deals Activos" value={deals} change={-2.1} />
        <StatCard title="Facturas" value={invoices} change={15.3} />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DealsPipeline />
        </div>
        <div>
          <RecentInvoices />
        </div>
      </div>
    </div>
  );
}