import { useMemo } from "react";
import { useDebounce } from "use-debounce";
import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { budgets } from "@/utils/budgetData";
import { BudgetStatus } from "@/utils/BudgetStatus";
import { filterBudgets } from "@/utils/filterBudgets";
import { BudgetSort, SortByDescription } from "@/utils/BudgetSort";

import { useFilters } from "@/hooks/useFilters";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Overlay } from "@/components/Overlay";
import { Checkbox } from "@/components/Checkbox";
import { BudgetCard } from "@/components/BudgetCard";
import { RadioButton } from "@/components/RadioButton";
import { StatusBadge } from "@/components/StatusBadge";

export function Home() {
  const { navigate } = useNavigation();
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

  const [debounceSearch] = useDebounce(filters.search, 300);

  const filteredBudgets = useMemo(
    () =>
      filterBudgets(budgets, {
        search: debounceSearch,
        statuses: filters.statuses,
        sortBy: filters.sortBy,
      }),
    [budgets, debounceSearch, filters.statuses, filters.sortBy]
  );

  const draftStatusCount = useMemo(() => {
    return budgets.reduce((acc, budget) => {
      if (budget.status === BudgetStatus.DRAFT) acc++;
      return acc;
    }, 0);
  }, [budgets]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.textGroup}>
          <Text style={styles.title}>Orçamentos</Text>

          <Text style={styles.subtitle}>
            Você tem {draftStatusCount} item em rascunho
          </Text>
        </View>

        <Button
          title="Novo"
          icon={{ name: "plus" }}
          onPress={() => navigate("new")}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.filter}>
          <Input
            iconLeft={{ name: "search" }}
            placeholder="Título ou cliente"
            containerStyle={{ flex: 1 }}
            onChangeText={handleSearchChange}
            value={filters.search}
          />

          <Button
            icon={{ name: "filter" }}
            isIconRight
            variant={hasActiveFilters(filters) ? "primary" : "secondary"}
            onPress={handleOpenOverlay}
          />
        </View>

        <FlatList
          data={filteredBudgets}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <BudgetCard data={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 280,
            gap: 8,
          }}
        />
      </View>

      <Overlay
        title="Filtrar e ordernar"
        visible={isOpenOverlay}
        onConfirm={() => {}}
        onCancel={handleCloseOverlay}
        content={
          <>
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
          </>
        }
        footer={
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
        }
      />
    </View>
  );
}
