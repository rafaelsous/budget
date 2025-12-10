import { useDebounce } from "use-debounce";
import { useCallback, useMemo, useState } from "react";
import { Alert, FlatList, Text, View } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";
import { BudgetSort, SortByDescription } from "@/utils/BudgetSort";

import { useFilters } from "@/hooks/useFilters";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Loading } from "@/components/Loading";
import { Overlay } from "@/components/Overlay";
import { Checkbox } from "@/components/Checkbox";
import { BudgetCard } from "@/components/BudgetCard";
import { RadioButton } from "@/components/RadioButton";
import { StatusBadge } from "@/components/StatusBadge";
import { budgetsStorage, BudgetStorage } from "@/storage/budgetsStorage";

export function Home() {
  const [budgets, setBudgets] = useState<BudgetStorage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { navigate } = useNavigation();
  const { getByFilters } = budgetsStorage;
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

  const draftStatusCount = useMemo(() => {
    return budgets.reduce((acc, budget) => {
      if (budget.status === BudgetStatus.DRAFT) acc++;
      return acc;
    }, 0);
  }, [budgets]);

  async function fetchBudgets() {
    try {
      setIsLoading(true);

      const data = await getByFilters(filters);
      setBudgets(data);
    } catch (error) {
      console.log(error);
      Alert.alert("Orçamentos", "Não foi possível carregar os orçamentos.");
    } finally {
      setIsLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      fetchBudgets();
    }, [debounceSearch, filters.statuses, filters.sortBy])
  );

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

        {isLoading ? (
          <View style={{ marginTop: 32 }}>
            <Loading />
          </View>
        ) : (
          <FlatList
            data={budgets}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <BudgetCard data={item} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 280,
              gap: 8,
            }}
            ListEmptyComponent={() => (
              <View style={styles.emptyList}>
                <Text style={styles.emptyListText}>
                  Você ainda não possui nenhum orçamento cadastrado.
                </Text>
              </View>
            )}
          />
        )}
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
