import AsyncStorage from "@react-native-async-storage/async-storage";
import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetFilters } from "@/utils/BudgetFilters";
import { filterBudgets } from "@/utils/filterBudgets";
import { BUDGET_STORAGE_KEY, FILTER_STORAGE_KEY } from "./storageConfig";

export type Item = {
  id: string;
  description: string;
  qty: number;
  price: number;
};
export type QuoteDoc = {
  id: string;
  client: string;
  title: string;
  items: Item[];
  discountPct?: number;
  status: BudgetStatus;
  createdAt: Date;
  updatedAt: Date;
};
export type BudgetResponse = QuoteDoc & {
  subtotal: number;
  discount: number;
  total: number;
};

async function get(): Promise<BudgetResponse[]> {
  const stored = await AsyncStorage.getItem(BUDGET_STORAGE_KEY);
  const docs: QuoteDoc[] = stored ? JSON.parse(stored) : [];
  return docs.map((raw) => {
    const legacy = raw as QuoteDoc & {
      customer?: string;
      services?: Array<Item & { title?: string; quantity?: number }>;
      discountPercent?: number;
    };
    const budget: QuoteDoc = {
      ...raw,
      client: raw.client ?? legacy.customer ?? "",
      items:
        raw.items ??
        (legacy.services ?? []).map((item) => ({
          id: item.id,
          description: item.description ?? item.title ?? "",
          qty: item.qty ?? item.quantity ?? 1,
          price: item.price,
        })),
      discountPct: raw.discountPct ?? legacy.discountPercent ?? 0,
    };
    const subtotal = budget.items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0,
    );
    const discount = (subtotal * (budget.discountPct ?? 0)) / 100;
    return { ...budget, subtotal, discount, total: subtotal - discount };
  });
}
async function getByFilters(filters: BudgetFilters) {
  return filterBudgets(await get(), filters);
}
async function save(budgets: QuoteDoc[]) {
  // Persiste so o documento, sem subtotal/discount/total calculados.
  const docs = budgets.map(
    ({
      id,
      client,
      title,
      items,
      discountPct,
      status,
      createdAt,
      updatedAt,
    }) => ({
      id,
      client,
      title,
      items,
      discountPct,
      status,
      createdAt,
      updatedAt,
    }),
  );
  await AsyncStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(docs));
}
async function add(newBudget: QuoteDoc) {
  await save([...(await get()), newBudget]);
}
async function findById(id: string) {
  const budget = (await get()).find((item) => item.id === id);
  if (!budget) {
    throw new Error("Orçamento não existe.");
  }
  return budget;
}
async function remove(id: string) {
  await save((await get()).filter((item) => item.id !== id));
}
async function update(updated: QuoteDoc) {
  const budgets = await get();
  if (!budgets.some((item) => item.id === updated.id))
    throw new Error("Orçamento não existe.");
  await save(budgets.map((item) => (item.id === updated.id ? updated : item)));
}
async function getFilters(): Promise<BudgetFilters> {
  const stored = await AsyncStorage.getItem(FILTER_STORAGE_KEY);
  return stored
    ? JSON.parse(stored)
    : { statuses: [], search: "", sortBy: undefined };
}
async function saveFilters(filters: BudgetFilters) {
  await AsyncStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
}
export const budgetsStorage = {
  add,
  update,
  remove,
  findById,
  getAll: get,
  getByFilters,
  getFilters,
  saveFilters,
};
