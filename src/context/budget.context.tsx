import { useDebounce } from "use-debounce";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { BudgetSort } from "@/utils/BudgetSort";
import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetFilters } from "@/utils/BudgetFilters";

import { BudgetResponse, budgetsStorage } from "@/storage/budgetsStorage";

export const FILTER_DEFAULT_VALUES = {
  statuses: [],
  search: "",
  sortBy: undefined,
};

type DraftFilters = Omit<BudgetFilters, "search">;

type BudgetContextType = {
  budgets: BudgetResponse[];
  filters: BudgetFilters;
  draftFilters: DraftFilters;
  handleFilters: (params: HandleFilterParams) => void;
  handleStatusFilter: (status: BudgetStatus) => void;
  handleSortFilter: (sort: BudgetSort) => void;
  handleApplyFilters: () => void;
  handleResetFilters: () => void;
};

type HandleFilterParams = {
  key: keyof BudgetFilters;
  value: string;
};

const BudgetContext = createContext({} as BudgetContextType);

export function BudgetContextProvider({
  children,
}: Readonly<React.PropsWithChildren>) {
  const [budgets, setBudgets] = useState<BudgetResponse[]>([]);
  const [filters, setFilters] = useState<BudgetFilters>(FILTER_DEFAULT_VALUES);
  const [draftFilters, setDraftFilters] = useState<DraftFilters>(filters);

  const { getByFilters } = budgetsStorage;

  const [search] = useDebounce(filters.search, 500);

  const fetchBudgets = useCallback(async () => {
    const data = await getByFilters({
      ...filters,
      search,
    });

    setBudgets(data);
  }, [search, filters.sortBy, filters.statuses]);

  function handleFilters({ key, value }: HandleFilterParams) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleStatusFilter(status: BudgetStatus) {
    setDraftFilters((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }));
  }

  function handleSortFilter(sort: BudgetSort) {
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
  }

  function handleResetFilters() {
    setDraftFilters(FILTER_DEFAULT_VALUES);
    setFilters(FILTER_DEFAULT_VALUES);
  }

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  return (
    <BudgetContext.Provider
      value={{
        budgets,
        filters,
        draftFilters,
        handleFilters,
        handleStatusFilter,
        handleSortFilter,
        handleApplyFilters,
        handleResetFilters,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudgetContext() {
  return useContext(BudgetContext);
}
