import { useState } from "react";

import { BudgetSort } from "@/utils/BudgetSort";
import { BudgetFilters } from "@/utils/BudgetFilters";

export const FILTER_DEFAULT_VALUES = {
  statuses: [],
  search: "",
  sortBy: undefined,
};

export function useFilters() {
  const [draftFilters, setDraftFilters] = useState<
    Omit<BudgetFilters, "search">
  >(FILTER_DEFAULT_VALUES);

  function handleDraftSort(sort: BudgetSort) {
    setDraftFilters((prev) => ({
      ...prev,
      sortBy: prev.sortBy === sort ? undefined : sort,
    }));
  }

  return {
    draftFilters,
    handleDraftSort,
  };
}
