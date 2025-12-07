import { BudgetSort } from "./BudgetSort";
import { BudgetStatus } from "./BudgetStatus";

export type BudgetFilters = {
  statuses?: BudgetStatus[];
  search?: string;
  sortBy?: keyof typeof BudgetSort;
};
