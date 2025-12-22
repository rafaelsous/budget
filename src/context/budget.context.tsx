import { useDebounce } from "use-debounce";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { BudgetSort } from "@/utils/BudgetSort";
import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetFilters } from "@/utils/BudgetFilters";

import {
  BudgetResponse,
  budgetsStorage,
  BudgetStorage,
} from "@/storage/budgetsStorage";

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
  draftStatusCount: number;
  createBudget: (budget: BudgetStorage) => Promise<void>;
  findBudgetById: (budgetId: string) => Promise<BudgetResponse>;
  removeBudget: (budgetId: string) => Promise<void>;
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
  const [draftStatusCount, setDraftStatusCount] = useState(0);

  const { getByFilters, add, findById, remove } = budgetsStorage;

  const [search] = useDebounce(filters.search, 500);

  const fetchBudgets = useCallback(async () => {
    const data = await getByFilters({
      ...filters,
      search,
    });

    setBudgets(data);
  }, [search, filters.sortBy, filters.statuses]);

  async function createBudget(budget: BudgetStorage) {
    await add(budget);
    await refreshBudgets();
  }

  async function findBudgetById(budgetId: string) {
    const response = await findById(budgetId);

    return response;
  }

  async function removeBudget(budgetId: string) {
    await remove(budgetId);
    await refreshBudgets();
  }

  const refreshBudgets = useCallback(async () => {
    const data = await getByFilters({
      ...filters,
      search,
    });

    setBudgets(data);
  }, [filters]);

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

  useMemo(() => {
    const total = budgets.reduce((acc, budget) => {
      if (budget.status === BudgetStatus.DRAFT) acc++;
      return acc;
    }, 0);

    setDraftStatusCount(total);
  }, [budgets]);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  return (
    <BudgetContext.Provider
      value={{
        budgets,
        filters,
        draftFilters,
        draftStatusCount,
        createBudget,
        findBudgetById,
        removeBudget,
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
