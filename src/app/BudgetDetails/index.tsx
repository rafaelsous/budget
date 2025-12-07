import { View } from "react-native";
import { useRoute } from "@react-navigation/native";

import { styles } from "./styles";

import { budgets } from "@/utils/budgetData";

import { Header } from "@/components/Header";
import { BudgetSummaryCard } from "@/components/BudgetSummaryCard";
import { StatusBadge } from "@/components/StatusBadge";

export function BudgetDetails() {
  const { params } = useRoute();
  const { id } = params as { id: string };

  const budget = budgets[Number(id) - 1];

  return (
    <View style={styles.container}>
      <Header
        title={`Orçamento #${id}`}
        contentRight={<StatusBadge status={budget.status} />}
      />

      <View style={styles.content}>
        <BudgetSummaryCard data={budget} />
      </View>
    </View>
  );
}
