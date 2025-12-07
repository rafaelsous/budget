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
