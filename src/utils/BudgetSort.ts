export enum BudgetSort {
  DATE_DESC = "date_desc",
  DATE_ASC = "date_asc",
  VALUE_DESC = "value_desc",
  VALUE_ASC = "value_asc",
}

export const SortByDescription: Record<keyof typeof BudgetSort, string> = {
  ["DATE_DESC"]: "Mais recente",
  ["DATE_ASC"]: "Mais antigo",
  ["VALUE_DESC"]: "Maior valor",
  ["VALUE_ASC"]: "Menor valor",
};

export const BUDGET_SORT_KEYS = Object.keys(BudgetSort) as Array<
  keyof typeof BudgetSort
>;
