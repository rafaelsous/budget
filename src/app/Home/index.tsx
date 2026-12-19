import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { useBudgetContext } from "@/context/budget.context";

import { Button } from "@/components/Button";
import { Loading } from "@/components/Loading";
import { BudgetCard } from "@/components/BudgetCard";
import { InputFilter } from "@/components/InputFilter";

export function Home() {
  const { budgets, draftStatusCount, filters, isLoadingBudgets } =
    useBudgetContext();
  const hasActiveFilter =
    Boolean(filters.search?.trim()) ||
    Boolean(filters.sortBy) ||
    filters.statuses.length > 0;

  const { navigate } = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.textGroup}>
          <Text style={styles.title}>Orçamentos</Text>

          {draftStatusCount > 0 && (
            <Text style={styles.subtitle}>
              Você tem {draftStatusCount}{" "}
              {draftStatusCount === 1 ? "item" : "itens"} em rascunho
            </Text>
          )}
        </View>

        <Button
          title="Novo"
          icon={{ name: "plus" }}
          onPress={() => navigate("new")}
        />
      </View>

      <View style={styles.content}>
        <InputFilter />

        {isLoadingBudgets ? (
          <View style={{ marginTop: 32 }}>
            <Loading />
          </View>
        ) : (
          <FlatList
            style={{ flex: 1 }}
            data={budgets}
            keyExtractor={(item) => item.id}
            renderItem={({ item: budget }) => <BudgetCard data={budget} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 24,
              gap: 12,
            }}
            ListEmptyComponent={() => (
              <View style={styles.emptyList}>
                <Text style={styles.emptyListText}>
                  {hasActiveFilter
                    ? "Nenhum orçamento encontrado para a busca ou filtros aplicados."
                    : "Você ainda não possui nenhum orçamento cadastrado."}
                </Text>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}
