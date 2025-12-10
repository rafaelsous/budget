import AsyncStorage from "@react-native-async-storage/async-storage";

import { BudgetStatus } from "@/utils/BudgetStatus";

import { BUDGET_STORAGE_KEY } from "./storageConfig";
import { BudgetFilters } from "@/utils/BudgetFilters";
import { filterBudgets } from "@/utils/filterBudgets";

type BudgetService = {
  id: string;
  title: string;
  description?: string;
  price: number;
  quantity: number;
};

export type BudgetStorage = {
  id: string;
  title: string;
  customer: string;
  status: BudgetStatus;
  discountPercent?: number;
  createdAt: Date;
  updatedAt: Date;

  services: BudgetService[];
};

async function get(): Promise<BudgetStorage[]> {
  try {
    const storedBudgets = await AsyncStorage.getItem(BUDGET_STORAGE_KEY);

    return storedBudgets ? JSON.parse(storedBudgets) : [];
  } catch (error) {
    throw new Error("GET_BUDGETS: " + error);
  }
}

async function getByFilters(filters: BudgetFilters): Promise<BudgetStorage[]> {
  const storedBudgets = await get();

  const result = filterBudgets(storedBudgets, filters);

  return result;
}

export const budgetsStorage = {
  getByFilters,
};
