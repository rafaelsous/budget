import { useMemo } from "react";
import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";

import { useBudgetContext } from "@/context/budget.context";

import { Button } from "@/components/Button";
import { Loading } from "@/components/Loading";
import { BudgetCard } from "@/components/BudgetCard";
import { InputFilter } from "@/components/InputFilter";

export function Home() {
  const { budgets } = useBudgetContext();

  const { navigate } = useNavigation();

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

          {draftStatusCount > 0 && (
            <Text style={styles.subtitle}>
              Você tem {draftStatusCount} item em rascunho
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

        {false ? (
          <View style={{ marginTop: 32 }}>
            <Loading />
          </View>
        ) : (
          <FlatList
            data={budgets}
            keyExtractor={(item) => item.id}
            renderItem={({ item: budget }) => <BudgetCard data={budget} />}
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
    </View>
  );
}
