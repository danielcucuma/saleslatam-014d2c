"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

const TAX_RATES: Record<string, number> = {
  AR: 0.21, BR: 0.18, CL: 0.19, CO: 0.19, MX: 0.16, PE: 0.18,
};

export async function createInvoice(data: {
  companyId: string;
  amount: number;
  currency: string;
  dueDate: Date;
  paymentMethod: string;
}) {
  const session = await auth.api.getSession();
  if (!session?.user) throw new Error("Unauthorized");

  const company = await prisma.company.findUnique({
    where: { id: data.companyId },
    select: { country: true },
  });
  if (!company) throw new Error("Company not found");

  const taxRate = TAX_RATES[company.country] || 0.16;
  const taxAmount = data.amount * taxRate;
  const total = data.amount + taxAmount;

  const invoice = await prisma.invoice.create({
    data: {
      ...data,
      taxRate,
      taxAmount,
      total,
      status: "draft",
      tenantId: session.user.tenantId,
    },
    include: { company: { select: { name: true, country: true } } },
  });

  revalidatePath("/invoices");
  return invoice;
}

export async function markInvoicePaid(invoiceId: string) {
  const invoice = await prisma.invoice.update({
    where: { id: invoiceId },
    data: { status: "paid", paidAt: new Date() },
  });

  revalidatePath("/invoices");
  return invoice;
}

export async function getInvoicesByTenant() {
  const session = await auth.api.getSession();
  if (!session?.user) throw new Error("Unauthorized");

  return prisma.invoice.findMany({
    where: { tenantId: session.user.tenantId },
    include: { company: { select: { name: true, country: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function calculateMRRByCountry(tenantId: string) {
  const invoices = await prisma.invoice.findMany({
    where: { tenantId, status: "paid" },
    include: { company: { select: { country: true } } },
  });

  return invoices.reduce((acc, inv) => {
    const country = inv.company.country;
    acc[country] = (acc[country] || 0) + inv.amount;
    return acc;
  }, {} as Record<string, number>);
}