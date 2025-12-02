export enum BudgetStatus {
  SENT = "sent",
  DRAFT = "draft",
  APPROVED = "approved",
  DECLINED = "declined",
}

export const BudgetStatusDescription: Record<BudgetStatus, string> = {
  [BudgetStatus.SENT]: "Enviado",
  [BudgetStatus.DRAFT]: "Rascunho",
  [BudgetStatus.APPROVED]: "Aprovado",
  [BudgetStatus.DECLINED]: "Recusado",
};
