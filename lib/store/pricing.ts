"use client";

import { useMemo } from "react";
import { setQueryData, invalidate, useQuery } from "@/lib/api/query";
import { adminApi, billingApi } from "@/lib/api/services";
import type { PricingConfig, PricingResponse } from "@/lib/api/types";
import { defaultPlanFeatures, plans as defaultPlans, products as defaultProducts, planIds, type PlanDefinition, type PlanId, type ProductDefinition, type ProductId } from "@/lib/plans";

// Plans and products from GET /pricing (current admin-edited prices, AUD). Until the first response
// arrives the shipped defaults are shown, so pricing cards never render empty.

export type { PricingConfig };

export function periodLabel(days: number | null) {
  if (days === null) return "Elbow + Knee cases";
  if (days === 365) return "1 year";
  return `${days} days`;
}

export function formatAud(amount: number) {
  return amount === 0 ? "$0" : `AUD $${amount.toLocaleString("en-AU", { maximumFractionDigits: 2 })}`;
}

export interface ResolvedPricing {
  plans: Record<PlanId, PlanDefinition & { features: string[] }>;
  products: Record<ProductId, ProductDefinition>;
}

const fallbackPricing: ResolvedPricing = {
  plans: Object.fromEntries(planIds.map((id) => [id, { ...defaultPlans[id], features: defaultPlanFeatures[id] }])) as ResolvedPricing["plans"],
  products: defaultProducts,
};

export function usePricingQuery() {
  return useQuery<PricingResponse>("pricing", billingApi.pricing);
}

/** Current prices, plans and products. */
export function usePricing(): ResolvedPricing {
  const data = usePricingQuery().data;
  return useMemo(() => (data ? { plans: data.plans, products: data.products } : fallbackPricing), [data]);
}

// ---- Admin pricing management (PR1–PR3) ----
export function useAdminPricing() {
  return useQuery<PricingConfig>("admin/pricing", adminApi.pricing);
}

function stored(config: PricingConfig) {
  setQueryData<PricingConfig>("admin/pricing", config);
  invalidate("pricing");
  return config;
}

export async function savePricing(config: PricingConfig) {
  return stored(await adminApi.savePricing(config));
}

export async function resetPricing() {
  return stored(await adminApi.restorePricing());
}
