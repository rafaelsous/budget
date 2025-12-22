import { Alert, Text, TouchableOpacity, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { useBudgetContext } from "@/context/budget.context";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { Icon } from "../Icon";
import { Button } from "../Button";
import { Footer } from "../Footer";
import { SortFilter } from "../SortFilter";
import { StatusFilter } from "../StatusFilter";

export function BudgetFilter() {
  const { closeBottomSheet } = useBottomSheetContext();
  const { handleApplyFilters, handleResetFilters } = useBudgetContext();

  function handleFilterBudgets() {
    try {
      handleApplyFilters();
    } catch (error) {
      console.log(error);
      Alert.alert("Orçamentos", "Não foi possível filtrar os orçamentos.");
    } finally {
      closeBottomSheet();
    }
  }

  function handleClearFilters() {
    try {
      handleResetFilters();
    } catch (error) {
      console.log(error);
      Alert.alert(
        "Orçamentos",
        "Não foi possível limpar os filtros dos orçamentos."
      );
    } finally {
      closeBottomSheet();
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Filtrar e ordenar</Text>

        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={16}
          onPress={closeBottomSheet}
        >
          <Icon name="multiply" color={theme.COLORS.GRAY_600} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <StatusFilter />

        <SortFilter />
      </View>

      <Footer>
        <Button
          title="Resetar filtros"
          variant="secondary"
          onPress={handleClearFilters}
        />

        <Button
          title="Aplicar"
          icon={{ name: "check" }}
          onPress={handleFilterBudgets}
        />
      </Footer>
    </View>
  );
}
