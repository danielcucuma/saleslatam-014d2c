import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;

// ── Tax Configuration by Country ──────────────────────────────
export const TAX_RATES: Record<string, { rate: number; type: string }> = {
  AR: { rate: 0.21, type: "IVA" },      // Argentina 21%
  BR: { rate: 0.18, type: "ICMS" },     // Brazil 18% (simplified)
  MX: { rate: 0.16, type: "IVA" },      // Mexico 16%
  CL: { rate: 0.19, type: "IVA" },      // Chile 19%
  CO: { rate: 0.19, type: "IVA" },      // Colombia 19%
  PE: { rate: 0.18, type: "IGV" },      // Peru 18%
  UY: { rate: 0.22, type: "IVA" },      // Uruguay 22%
};

export function getTaxRate(country: string): number {
  return TAX_RATES[country]?.rate ?? 0;
}

export function calculateTax(amount: number, country: string): number {
  const rate = getTaxRate(country);
  return Math.round(amount * rate * 100) / 100;
}