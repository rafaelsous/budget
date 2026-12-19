import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { BudgetSort } from "@/utils/BudgetSort";
import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetFilters } from "@/utils/BudgetFilters";
import { filterBudgets } from "@/utils/filterBudgets";
import {
  BudgetResponse,
  budgetsStorage,
  QuoteDoc,
} from "@/storage/budgetsStorage";

export const FILTER_DEFAULT_VALUES: BudgetFilters = {
  statuses: [],
  search: "",
  sortBy: undefined,
};
type BudgetContextType = {
  budgets: BudgetResponse[];
  filters: BudgetFilters;
  draftFilters: BudgetFilters;
  draftStatusCount: number;
  isLoadingBudgets: boolean;
  createBudget: (budget: QuoteDoc) => Promise<void>;
  findBudgetById: (id: string) => Promise<BudgetResponse>;
  removeBudget: (id: string) => Promise<void>;
  updateBudget: (budget: QuoteDoc) => Promise<void>;
  handleFilters: (params: { key: keyof BudgetFilters; value: string }) => void;
  handleStatusFilter: (status: BudgetStatus) => void;
  handleSortFilter: (sort: BudgetSort) => void;
  handleApplyFilters: () => void;
  handleResetFilters: () => void;
  handleSyncDraftFilters: () => void;
};
const BudgetContext = createContext({} as BudgetContextType);

export function BudgetContextProvider({
  children,
}: Readonly<React.PropsWithChildren>) {
  const [budgets, setBudgets] = useState<BudgetResponse[]>([]);
  const [filters, setFilters] = useState<BudgetFilters>(FILTER_DEFAULT_VALUES);
  const [draftFilters, setDraftFilters] = useState<BudgetFilters>(
    FILTER_DEFAULT_VALUES,
  );
  const [draftStatusCount, setDraftStatusCount] = useState(0);
  const [isLoadingBudgets, setIsLoadingBudgets] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  // Busca aplicada com debounce: qualquer quantidade de caracteres vale
  // (inclusive 1); o filtro so roda 500ms depois da ultima tecla, e limpar
  // o campo aplica na hora.
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const refreshRequest = useRef(0);
  const filtersRef = useRef(filters);
  const debouncedSearchRef = useRef(debouncedSearch);

  useEffect(() => {
    filtersRef.current = filters;
    debouncedSearchRef.current = debouncedSearch;
  }, [filters, debouncedSearch]);

  useEffect(() => {
    if (!hydrated) return;
    const value = filters.search ?? "";
    if (!value) {
      setDebouncedSearch("");
      return;
    }
    const timer = setTimeout(() => setDebouncedSearch(value), 500);
    return () => clearTimeout(timer);
  }, [filters.search, hydrated]);

  const refresh = useCallback(async () => {
    const request = ++refreshRequest.current;
    try {
      const all = await budgetsStorage.getAll();
      // Ignora resposta antiga se outra atualizacao comecou depois.
      if (request !== refreshRequest.current) return;
      setBudgets(
        filterBudgets(all, {
          ...filtersRef.current,
          search: debouncedSearchRef.current,
        }),
      );
      // O contador de rascunhos e sobre todos os orcamentos, nao so os
      // que passam no filtro/busca atual.
      setDraftStatusCount(
        all.filter((budget) => budget.status === BudgetStatus.DRAFT).length,
      );
    } catch (error) {
      console.log(error);
    } finally {
      if (request === refreshRequest.current) setIsLoadingBudgets(false);
    }
  }, []);

  useEffect(() => {
    budgetsStorage
      .getFilters()
      .then((saved) => {
        setFilters(saved);
        setDraftFilters(saved);
        setDebouncedSearch(saved.search ?? "");
      })
      .catch((error) => console.log(error))
      .finally(() => setHydrated(true));
  }, []);
  // Recarrega quando o filtro aplicado muda (busca ja com debounce, status
  // ou ordenacao) — digitar nao relê o armazenamento a cada tecla.
  useEffect(() => {
    if (hydrated) {
      void refresh();
      budgetsStorage
        .saveFilters({ ...filtersRef.current, search: debouncedSearch })
        .catch((error) => console.log(error));
    }
  }, [refresh, hydrated, debouncedSearch, filters.statuses, filters.sortBy]);

  async function createBudget(budget: QuoteDoc) {
    await budgetsStorage.add(budget);
    await refresh();
  }
  async function updateBudget(budget: QuoteDoc) {
    await budgetsStorage.update(budget);
    await refresh();
  }
  async function removeBudget(id: string) {
    await budgetsStorage.remove(id);
    await refresh();
  }
  const findBudgetById = useCallback(
    (id: string) => budgetsStorage.findById(id),
    [],
  );
  function handleFilters({
    key,
    value,
  }: {
    key: keyof BudgetFilters;
    value: string;
  }) {
    setFilters((prev) => ({ ...prev, [key]: value }));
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
    setDebouncedSearch("");
  }
  // Ao abrir a folha de filtros, o rascunho volta ao que esta aplicado;
  // fechar sem aplicar nao deixa selecao fantasma para a proxima abertura.
  function handleSyncDraftFilters() {
    setDraftFilters(filters);
  }
  return (
    <BudgetContext.Provider
      value={{
        budgets,
        filters,
        draftFilters,
        draftStatusCount,
        isLoadingBudgets,
        createBudget,
        updateBudget,
        findBudgetById,
        removeBudget,
        handleFilters,
        handleStatusFilter,
        handleSortFilter,
        handleApplyFilters,
        handleResetFilters,
        handleSyncDraftFilters,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}
export function useBudgetContext() {
  return useContext(BudgetContext);
}
