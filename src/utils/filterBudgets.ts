import type { BudgetResponse } from "@/storage/budgetsStorage";

import type { BudgetFilters } from "./BudgetFilters";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filterBudgets(data: BudgetResponse[], filters: BudgetFilters) {
  let result = [...data];

  // Texto (título ou cliente), sem diferenciar acentos
  const query = normalize(filters.search ?? "");
  if (query) {
    result = result.filter(
      (item) =>
        normalize(item.title).includes(query) ||
        normalize(item.client).includes(query),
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

      if (filters.sortBy === "value_desc") return b.total - a.total;

      if (filters.sortBy === "value_asc") return a.total - b.total;

      return 0;
    });
  }

  return result;
}
