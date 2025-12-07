import { BudgetStatus } from "./BudgetStatus";

export type Budget = {
  id: string;
  title: string;
  customer: string;
  value: number;
  status: BudgetStatus;
  createdAt: Date;
};
