import { Budget } from "./BudgetCreate";
import { BudgetStatus } from "./BudgetStatus";

export const budgets: Budget[] = [
  {
    id: "1",
    title: "Desenvolvimento de aplicativo de loja online",
    customer: "Soluções Tecnológicas Beta",
    value: 22300,
    status: BudgetStatus.APPROVED,
    createdAt: new Date("2025-12-07"),
  },
  {
    id: "2",
    title: "Consultoria em marketing digital",
    customer: "Marketing Wizards",
    value: 4000,
    status: BudgetStatus.DRAFT,
    createdAt: new Date("2025-11-27"),
  },
  {
    id: "3",
    title: "Serviços de SEO",
    customer: "SEO Masters",
    value: 3500,
    status: BudgetStatus.SENT,
    createdAt: new Date("2025-11-013"),
  },
  {
    id: "4",
    title: "Criação de conteúdo",
    customer: "Content Creators",
    value: 2500,
    status: BudgetStatus.DRAFT,
    createdAt: new Date("2025-12-01"),
  },
  {
    id: "5",
    title: "Gestão de redes sociais",
    customer: "Social Experts",
    value: 1800,
    status: BudgetStatus.DECLINED,
    createdAt: new Date("2025-10-21"),
  },
  {
    id: "6",
    title: "Design de interface",
    customer: "UI/UX Designers",
    value: 5200,
    status: BudgetStatus.APPROVED,
    createdAt: new Date("2025-10-15"),
  },
];
