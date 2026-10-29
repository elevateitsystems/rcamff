"use client";

import { useMemo } from "react";
import { defaultPlanFeatures, plans as defaultPlans, products as defaultProducts, planIds, type PlanDefinition, type PlanId, type ProductDefinition, type ProductId } from "@/lib/plans";
import { readValue, removeValue, useStoredValue, writeValue } from "./local";

// Administrator-managed pricing. Defaults ship with the app (lib/plans.ts); the first edit stores
// only the changed numbers and text, so students always see the latest published prices.

export interface PlanOverride {
  name: string;
  priceAud: number;
  durationDays: number | null;
  examinerAttempts: number;
  summary: string;
  features: string[];
}

export interface ProductOverride {
  name: string;
  priceAud: number;
  tokens: number;
}

export interface PricingConfig {
  plans: Record<PlanId, PlanOverride>;
  products: Record<ProductId, ProductOverride>;
}

const KEY = "wxr:pricing:v1";

export const defaultPricing: PricingConfig = {
  plans: Object.fromEntries(planIds.map((id) => [id, { name: defaultPlans[id].name, priceAud: defaultPlans[id].priceAud, durationDays: defaultPlans[id].durationDays, examinerAttempts: defaultPlans[id].examinerAttempts, summary: defaultPlans[id].summary, features: defaultPlanFeatures[id] }])) as PricingConfig["plans"],
  products: Object.fromEntries(Object.values(defaultProducts).map((product) => [product.id, { name: product.name, priceAud: product.priceAud, tokens: product.tokens }])) as PricingConfig["products"],
};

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

function resolve(config: PricingConfig): ResolvedPricing {
  const plans = Object.fromEntries(planIds.map((id) => {
    const base = defaultPlans[id];
    const edit = config.plans[id] ?? defaultPricing.plans[id];
    return [id, { ...base, name: edit.name, priceAud: edit.priceAud, price: formatAud(edit.priceAud), durationDays: edit.durationDays, period: periodLabel(edit.durationDays), examinerAttempts: edit.examinerAttempts, summary: edit.summary, features: edit.features }];
  })) as ResolvedPricing["plans"];
  const products = Object.fromEntries(Object.values(defaultProducts).map((base) => {
    const edit = config.products[base.id] ?? defaultPricing.products[base.id];
    return [base.id, { ...base, name: edit.name, priceAud: edit.priceAud, tokens: edit.tokens }];
  })) as ResolvedPricing["products"];
  return { plans, products };
}

/** Current prices, plans and products (defaults merged with the administrator's edits). */
export function usePricing(): ResolvedPricing {
  const config = useStoredValue(KEY, defaultPricing);
  return useMemo(() => resolve(config), [config]);
}

export function useStoredPricing(): PricingConfig {
  return useStoredValue(KEY, defaultPricing);
}

export function readPricing(): ResolvedPricing {
  return resolve(readValue(KEY, defaultPricing));
}

export function savePricing(config: PricingConfig) {
  return writeValue(KEY, config);
}

export function resetPricing() {
  removeValue(KEY);
}
