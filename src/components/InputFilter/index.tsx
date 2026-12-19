import { View } from "react-native";

import { styles } from "./styles";

import { useBudgetContext } from "@/context/budget.context";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { Input } from "../Input";
import { Button } from "../Button";
import { BudgetFilter } from "../BudgetFilter";

export function InputFilter() {
  const { filters, handleFilters, handleSyncDraftFilters } = useBudgetContext();
  const { openBottomSheet } = useBottomSheetContext();

  return (
    <View style={styles.container}>
      <Input
        iconLeft={{ name: "search" }}
        placeholder="Título ou cliente"
        containerStyle={{ flex: 1 }}
        onChangeText={(value) => {
          handleFilters({
            key: "search",
            value,
          });
        }}
        value={filters.search}
      />

      <Button
        icon={{ name: "filter" }}
        isIconRight
        accessibilityLabel="Filtrar e ordenar orçamentos"
        variant={
          filters.sortBy || filters.statuses.length ? "primary" : "secondary"
        }
        onPress={() => {
          handleSyncDraftFilters();
          openBottomSheet(<BudgetFilter />);
        }}
      />
    </View>
  );
}
