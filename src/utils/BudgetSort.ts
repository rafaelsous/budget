export enum BudgetSort {
  DATE_DESC = "date_desc",
  DATE_ASC = "date_asc",
  VALUE_DESC = "value_desc",
  VALUE_ASC = "value_asc",
}

export const SortByDescription: Record<BudgetSort, string> = {
  [BudgetSort.DATE_DESC]: "Mais recente",
  [BudgetSort.DATE_ASC]: "Mais antigo",
  [BudgetSort.VALUE_DESC]: "Maior valor",
  [BudgetSort.VALUE_ASC]: "Menor valor",
};
