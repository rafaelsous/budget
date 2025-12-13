import { Text, TouchableOpacity, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { useFilters } from "@/hooks/useFilters";
import { useBottomSheetContext } from "@/context/bottomsheet.context";

import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetSort, SortByDescription } from "@/utils/BudgetSort";

import { Icon } from "../Icon";
import { Button } from "../Button";
import { Footer } from "../Footer";
import { Checkbox } from "../Checkbox";
import { RadioButton } from "../RadioButton";
import { StatusBadge } from "../StatusBadge";

export function BudgetFilter() {
  const { closeBottomSheet } = useBottomSheetContext();
  const {
    filters,
    draftFilters,
    isOpenOverlay,
    handleOpenOverlay,
    handleCloseOverlay,
    hasActiveFilters,
    handleSearchChange,
    toggleDraftStatus,
    handleDraftSort,
    handleApplyFilters,
    handleResetFilters,
  } = useFilters();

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
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Status</Text>

          <View style={styles.statusGroup}>
            {Object.values(BudgetStatus).map((status) => (
              <View key={status}>
                <Checkbox
                  checked={draftFilters.statuses!.includes(status)}
                  onPress={() => toggleDraftStatus(status)}
                >
                  <StatusBadge status={status} />
                </Checkbox>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Ordenação</Text>

          <View style={styles.statusGroup}>
            {Object.values(BudgetSort).map((item) => (
              <View key={item}>
                <RadioButton
                  label={SortByDescription[item]}
                  selected={draftFilters.sortBy === item}
                  onPress={() => handleDraftSort(item)}
                />
              </View>
            ))}
          </View>
        </View>
      </View>

      <Footer>
        <Button
          title="Resetar filtros"
          variant="secondary"
          onPress={handleResetFilters}
        />

        <Button
          title="Aplicar"
          icon={{ name: "check" }}
          onPress={handleApplyFilters}
        />
      </Footer>
    </View>
  );
}
