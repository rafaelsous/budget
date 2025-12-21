import { useCallback, useState } from "react";

import { budgetsStorage } from "@/storage/budgetsStorage";

import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { BudgetSort } from "@/utils/BudgetSort";
import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetFilters } from "@/utils/BudgetFilters";

export const FILTER_DEFAULT_VALUES = {
  statuses: [],
  search: "",
  sortBy: undefined,
};

export function useFilters() {
  const [filters, setFilters] = useState<BudgetFilters>(FILTER_DEFAULT_VALUES);
  const [draftFilters, setDraftFilters] =
    useState<Omit<BudgetFilters, "search">>(filters);
  const [hasActiveFilter, setHasActiveFilter] = useState(false);

  const { closeBottomSheet } = useBottomSheetContext();

  const { getByFilters } = budgetsStorage;

  const fetchBudgets = useCallback(async () => {
    console.log("Filtering...");

    setHasActiveFilter(
      filters.search!.trim().length > 0 ||
        filters.statuses.length > 0 ||
        filters.sortBy != undefined
    );
    const data = await getByFilters(filters);

    return data;
  }, [filters.search, draftFilters.sortBy, draftFilters.statuses]);

  function handleSearchChange(search: string) {
    setFilters((prev) => ({ ...prev, search }));
  }

  function toggleDraftStatus(status: BudgetStatus) {
    setDraftFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  }

  function handleDraftSort(sort: BudgetSort) {
    setDraftFilters((prev) => ({
      ...prev,
      sortBy: prev.sortBy === sort ? undefined : sort,
    }));
  }

  function handleApplyFilters() {
    console.log(filters);
    console.log(draftFilters);

    setFilters((prev) => ({
      ...prev,
      statuses: draftFilters.statuses,
      sortBy: draftFilters.sortBy,
    }));

    closeBottomSheet();
  }

  function handleResetFilters() {
    setFilters(FILTER_DEFAULT_VALUES);
    setDraftFilters(FILTER_DEFAULT_VALUES);

    closeBottomSheet();
  }

  return {
    fetchBudgets,

    // estado principal
    filters,

    // input
    handleSearchChange,

    // draft (overlay)
    draftFilters,
    toggleDraftStatus,
    handleDraftSort,

    // ações
    handleApplyFilters,
    handleResetFilters,

    // ui
    hasActiveFilter,
  };
}
