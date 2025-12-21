import { Text, View } from "react-native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";

import { Checkbox } from "../Checkbox";
import { StatusBadge } from "../StatusBadge";
import { useBudgetContext } from "@/context/budget.context";

export function StatusFilter() {
  const { draftFilters, handleStatusFilter } = useBudgetContext();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Status</Text>

      <View style={styles.group}>
        {Object.values(BudgetStatus).map((status) => (
          <View key={status}>
            <Checkbox
              checked={draftFilters.statuses.includes(status)}
              onPress={() => handleStatusFilter(status)}
            >
              <StatusBadge status={status} />
            </Checkbox>
          </View>
        ))}
      </View>
    </View>
  );
}
