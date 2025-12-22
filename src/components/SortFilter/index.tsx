import { Text, View } from "react-native";

import { BudgetSort, SortByDescription } from "@/utils/BudgetSort";

import { useBudgetContext } from "@/context/budget.context";

import { RadioButton } from "../RadioButton";
import { styles } from "./styles";

export function SortFilter() {
  const { draftFilters, handleSortFilter } = useBudgetContext();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Ordenação</Text>

      <View style={styles.group}>
        {Object.values(BudgetSort).map((item) => (
          <View key={item}>
            <RadioButton
              label={SortByDescription[item]}
              selected={draftFilters.sortBy === item}
              onPress={() => handleSortFilter(item)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}
