import { Budget } from "./BudgetCreate";
import { BudgetFilters } from "./BudgetFilters";

export function filterBudgets(data: Budget[], filters: BudgetFilters) {
  let result = [...data];

  // Texto (título ou cliente)
  if (filters.search!.trim()) {
    const q = filters.search!.toLowerCase();

    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.customer.toLowerCase().includes(q)
    );
  }

  // Status (multi seleção)
  if (filters.statuses!.length) {
    result = result.filter((item) => filters.statuses!.includes(item.status));
  }

  // Ordenação
  if (filters.sortBy) {
    result.sort((a, b) => {
      if (filters.sortBy === "DATE_DESC")
        return b.createdAt.getTime() - a.createdAt.getTime();

      if (filters.sortBy === "DATE_ASC")
        return a.createdAt.getTime() - b.createdAt.getTime();

      if (filters.sortBy === "VALUE_DESC") return b.value - a.value;

      if (filters.sortBy === "VALUE_ASC") return a.value - b.value;

      return 0;
    });
  }

  return result;
}
