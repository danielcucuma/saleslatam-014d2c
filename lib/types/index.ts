// Auth & Tenant
export type UserRole = "owner" | "admin" | "member";

export interface AuthSession {
  user: {
    id: string;
    email: string;
    name?: string;
    avatarUrl?: string;
  };
  tenantId: string;
  role: UserRole;
}

export interface TenantContext {
  id: string;
  name: string;
  slug: string;
  country: string;
  plan: "starter" | "professional";
  taxId?: string;
}

// Companies & Deals
export type CompanyStatus = "prospect" | "customer" | "churned";
export type DealStage = "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
export type Currency = "USD" | "ARS" | "BRL" | "MXN" | "CLP" | "COP" | "PEN";

export interface Company {
  id: string;
  tenantId: string;
  name: string;
  country: string;
  industry?: string;
  mrr: number;
  status: CompanyStatus;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Deal {
  id: string;
  tenantId: string;
  companyId: string;
  title: string;
  amountUsd: number;
  currency: Currency;
  stage: DealStage;
  probability: number;
  closeDate: Date;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Invoicing & Tax
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";
export type PaymentMethod = "stripe" | "mercado_pago" | "wompi" | "khipu";

export interface Invoice {
  id: string;
  tenantId: string;
  companyId: string;
  invoiceNumber: string;
  amount: number;
  currency: Currency;
  taxRate: number;
  taxAmount: number;
  status: InvoiceStatus;
  dueDate: Date;
  paymentMethod?: PaymentMethod;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaxConfig {
  country: string;
  rate: number; // 0.21 for 21%
  type: "IVA" | "ICMS" | "GST"; // varies by country
}

// Subscriptions
export interface Subscription {
  id: string;
  tenantId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  status: "active" | "trialing" | "canceled" | "past_due";
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Dashboard Metrics
export interface DashboardMetrics {
  totalMrr: number;
  totalArr: number;
  activeDeals: number;
  conversionRate: number;
  churnRate: number;
  avgDealSize: number;
  dealsByStage: Record<DealStage, number>;
  revenueByCountry: Record<string, number>;
}

export interface PipelineMetrics {
  stage: DealStage;
  count: number;
  totalValue: number;
  avgValue: number;
  probability: number;
}