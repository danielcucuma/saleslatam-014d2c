"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createDeal(data: {
  companyId: string;
  title: string;
  amountUsd: number;
  currency: string;
  stage: string;
  probability: number;
  closeDate: Date;
}) {
  const session = await auth.api.getSession();
  if (!session?.user) throw new Error("Unauthorized");

  const deal = await prisma.deal.create({
    data: {
      ...data,
      ownerId: session.user.id,
      tenantId: session.user.tenantId,
    },
    include: { company: true, owner: { select: { name: true, email: true } } },
  });

  revalidatePath("/deals");
  return deal;
}

export async function updateDealStage(dealId: string, newStage: string) {
  const session = await auth.api.getSession();
  if (!session?.user) throw new Error("Unauthorized");

  const deal = await prisma.deal.update({
    where: { id: dealId },
    data: { stage: newStage, updatedAt: new Date() },
    include: { company: true },
  });

  revalidatePath("/deals");
  return deal;
}

export async function getDealsByTenant() {
  const session = await auth.api.getSession();
  if (!session?.user) throw new Error("Unauthorized");

  return prisma.deal.findMany({
    where: { tenantId: session.user.tenantId },
    include: {
      company: { select: { name: true, country: true } },
      owner: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function calculateDealMetrics(tenantId: string) {
  const deals = await prisma.deal.findMany({
    where: { tenantId },
    select: { amountUsd: true, stage: true, probability: true },
  });

  const totalPipeline = deals.reduce((sum, d) => sum + d.amountUsd, 0);
  const weightedPipeline = deals.reduce((sum, d) => sum + d.amountUsd * (d.probability / 100), 0);
  const stageBreakdown = deals.reduce((acc, d) => {
    acc[d.stage] = (acc[d.stage] || 0) + d.amountUsd;
    return acc;
  }, {} as Record<string, number>);

  return { totalPipeline, weightedPipeline, stageBreakdown };
}