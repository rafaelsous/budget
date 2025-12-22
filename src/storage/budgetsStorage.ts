import AsyncStorage from "@react-native-async-storage/async-storage";

import { BudgetStatus } from "@/utils/BudgetStatus";

import { BUDGET_STORAGE_KEY } from "./storageConfig";
import { BudgetFilters } from "@/utils/BudgetFilters";
import { filterBudgets } from "@/utils/filterBudgets";

export type BudgetService = {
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

export type BudgetResponse = {
  id: string;
  title: string;
  customer: string;
  status: BudgetStatus;
  discountPercent?: number;
  subtotal: number;
  createdAt: Date;
  updatedAt: Date;

  services: BudgetService[];
};

async function get(): Promise<BudgetResponse[]> {
  try {
    const storedBudgets = await AsyncStorage.getItem(BUDGET_STORAGE_KEY);

    const storedBudgetsJson: BudgetResponse[] = storedBudgets
      ? JSON.parse(storedBudgets)
      : [];

    return storedBudgetsJson
      ? storedBudgetsJson.map((budget) => ({
          ...budget,
          subtotal: budget.services.reduce((acc, { price, quantity }) => {
            acc = acc + price * quantity;

            return acc;
          }, 0),
        }))
      : storedBudgetsJson;
  } catch (error) {
    throw new Error("GET_BUDGETS: " + error);
  }
}

async function getByFilters(filters: BudgetFilters): Promise<BudgetResponse[]> {
  const storedBudgets = await get();

  const result = filterBudgets(storedBudgets, filters);

  return result;
}

async function save(budgets: BudgetStorage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(budgets));
  } catch (error) {
    throw new Error("SAVE_BUDGETS: " + error);
  }
}

async function add(newBudget: BudgetStorage): Promise<void> {
  const storedBudgets = await get();
  const updatedBudgets = [...storedBudgets, newBudget];

  await save(updatedBudgets);
}

async function findById(id: string): Promise<BudgetResponse> {
  const storedBudgets = await get();

  const budget = storedBudgets.find((budget) => budget.id === id);

  if (!budget) {
    throw new Error("Orçamento não existe.");
  }

  return budget;
}

async function remove(removedBudgetId: string): Promise<void> {
  const storedBudgets = await get();

  const updatedBudgets = storedBudgets.filter(
    (budget) => budget.id !== removedBudgetId
  );
  await save(updatedBudgets);
}

export const budgetsStorage = {
  add,
  remove,
  findById,
  getByFilters,
};
