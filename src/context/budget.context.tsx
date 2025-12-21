import { useDebounce } from "use-debounce";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { BudgetFilters } from "@/utils/BudgetFilters";

import { useBottomSheetContext } from "./bottomsheet.context";

import { budgetsStorage, BudgetStorage } from "@/storage/budgetsStorage";

export const FILTER_DEFAULT_VALUES = {
  statuses: [],
  search: "",
  sortBy: undefined,
};

type BudgetContextType = {
  budgets: BudgetStorage[];
  filters: BudgetFilters;
  handleApplyFilters: (params: HandleFilterParams) => void;
};

type HandleFilterParams = {
  key: keyof BudgetFilters;
  value: string;
};

const BudgetContext = createContext({} as BudgetContextType);

export function BudgetContextProvider({
  children,
}: Readonly<React.PropsWithChildren>) {
  const [budgets, setBudgets] = useState<BudgetStorage[]>([]);
  const [filters, setFilters] = useState<BudgetFilters>(FILTER_DEFAULT_VALUES);

  const { getByFilters } = budgetsStorage;
  const { closeBottomSheet } = useBottomSheetContext();

  const [search] = useDebounce(filters.search, 500);

  const fetchBudgets = useCallback(async () => {
    const data = await getByFilters({
      ...filters,
      search,
    });

    setBudgets(data);
  }, [search, filters.sortBy, filters.statuses]);

  function handleApplyFilters({ key, value }: HandleFilterParams) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleResetFilters() {
    setFilters(FILTER_DEFAULT_VALUES);
    closeBottomSheet();
  }

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  return (
    <BudgetContext.Provider
      value={{
        budgets,
        filters,
        handleApplyFilters,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudgetContext() {
  return useContext(BudgetContext);
}
