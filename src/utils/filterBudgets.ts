import { BudgetResponse } from "@/storage/budgetsStorage";

import { BudgetFilters } from "./BudgetFilters";

export function filterBudgets(data: BudgetResponse[], filters: BudgetFilters) {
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
  if (filters.statuses.length) {
    result = result.filter((item) => filters.statuses.includes(item.status));
  }

  // Ordenação
  if (filters.sortBy) {
    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (filters.sortBy === "date_desc") return dateB - dateA;

      if (filters.sortBy === "date_asc") return dateA - dateB;

      if (filters.sortBy === "value_desc") return b.subtotal - a.subtotal;

      if (filters.sortBy === "value_asc") return a.subtotal - b.subtotal;

      return 0;
    });
  }

  return result;
}
