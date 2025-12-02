export enum BudgetStatus {
  DRAFT = "draft",
  SENT = "sent",
  APPROVED = "approved",
  DECLINED = "declined",
}

export const BudgetStatusDescription: Record<BudgetStatus, string> = {
  [BudgetStatus.DRAFT]: "Rascunho",
  [BudgetStatus.SENT]: "Enviado",
  [BudgetStatus.APPROVED]: "Aprovado",
  [BudgetStatus.DECLINED]: "Recusado",
};

export const BUDGET_STATUS_KEYS = Object.keys(BudgetStatus) as Array<
  keyof typeof BudgetStatus
>;
