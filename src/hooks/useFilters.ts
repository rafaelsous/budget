import { useState } from "react";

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
  const [isOpenOverlay, setIsOpenOverlay] = useState(false);

  function handleOpenOverlay() {
    setDraftFilters({
      statuses: filters.statuses,
      sortBy: filters.sortBy,
    });

    setIsOpenOverlay(true);
  }

  function handleCloseOverlay() {
    setIsOpenOverlay(false);
  }

  function hasActiveFilters(filters: BudgetFilters): boolean {
    return (
      filters.search!.trim().length > 0 ||
      filters.statuses!.length > 0 ||
      filters.sortBy !== undefined
    );
  }

  function handleSearchChange(search: string) {
    setFilters((prev) => ({ ...prev, search }));
  }

  function toggleDraftStatus(status: BudgetStatus) {
    setDraftFilters((prev) => ({
      ...prev,
      statuses: prev.statuses!.includes(status)
        ? prev.statuses!.filter((s) => s !== status)
        : [...prev.statuses!, status],
    }));
  }

  function handleDraftSort(sort: keyof typeof BudgetSort) {
    setDraftFilters((prev) => ({
      ...prev,
      sortBy: prev.sortBy === sort ? undefined : sort,
    }));
  }

  function handleApplyFilters() {
    setFilters((prev) => ({
      ...prev,
      statuses: draftFilters.statuses,
      sortBy: draftFilters.sortBy,
    }));

    setIsOpenOverlay(false);
  }

  function handleResetFilters() {
    setFilters(FILTER_DEFAULT_VALUES);
    setDraftFilters(FILTER_DEFAULT_VALUES);

    setIsOpenOverlay(false);
  }

  return {
    // estado principal
    filters,

    // input
    handleSearchChange,

    // overlay
    isOpenOverlay,
    handleOpenOverlay,
    handleCloseOverlay,

    // draft (overlay)
    draftFilters,
    toggleDraftStatus,
    handleDraftSort,

    // ações
    handleApplyFilters,
    handleResetFilters,

    // ui
    hasActiveFilters,
  };
}
