import AsyncStorage from "@react-native-async-storage/async-storage";

import { BudgetStatus } from "@/utils/BudgetStatus";

const BUDGET_STORAGE_KEY = "@budget:budgets";

export type BudgetStorage = {
  id: string;
  title: string;
  customer: string;
  value: number;
  status: BudgetStatus;
  createdAt: Date;
  updatedAt: Date;
};

async function get(): Promise<BudgetStorage[]> {
  try {
    const storedBudgets = await AsyncStorage.getItem(BUDGET_STORAGE_KEY);

    return storedBudgets ? JSON.parse(storedBudgets) : [];
  } catch (error) {
    throw new Error("GET_BUDGETS: " + error);
  }
}

export const budgetsStorage = {
  get,
};
