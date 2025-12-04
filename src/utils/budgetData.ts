import { numberToCurrency } from "./numberToCurrency";

import { BudgetProps } from "@/components/BudgetCard";

export const budgets: BudgetProps[] = [
  {
    id: "1",
    title: "Desenvolvimento de aplicativo de loja online",
    customer: "Soluções Tecnológicas Beta",
    value: numberToCurrency(22300, true),
    status: "APPROVED",
  },
  {
    id: "2",
    title: "Consultoria em marketing digital",
    customer: "Marketing Wizards",
    value: numberToCurrency(4000, true),
    status: "DRAFT",
  },
  {
    id: "3",
    title: "Serviços de SEO",
    customer: "SEO Masters",
    value: numberToCurrency(3500, true),
    status: "SENT",
  },
  {
    id: "4",
    title: "Criação de conteúdo",
    customer: "Content Creators",
    value: numberToCurrency(2500, true),
    status: "DRAFT",
  },
  {
    id: "5",
    title: "Gestão de redes sociais",
    customer: "Social Experts",
    value: numberToCurrency(1800, true),
    status: "DECLINED",
  },
  {
    id: "6",
    title: "Design de interface",
    customer: "UI/UX Designers",
    value: numberToCurrency(5200, true),
    status: "APPROVED",
  },
  {
    id: "7",
    title: "Desenvolvimento de aplicativo de loja online",
    customer: "Soluções Tecnológicas Beta",
    value: numberToCurrency(22300, true),
    status: "APPROVED",
  },
  {
    id: "8",
    title: "Consultoria em marketing digital",
    customer: "Marketing Wizards",
    value: numberToCurrency(4000, true),
    status: "DRAFT",
  },
  {
    id: "9",
    title: "Serviços de SEO",
    customer: "SEO Masters",
    value: numberToCurrency(3500, true),
    status: "SENT",
  },
];
