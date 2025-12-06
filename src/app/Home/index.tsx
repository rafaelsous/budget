import { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { budgets } from "@/utils/budgetData";
import { BUDGET_STATUS_KEYS, BudgetStatus } from "@/utils/BudgetStatus";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Overlay } from "@/components/Overlay";
import { BudgetCard } from "@/components/BudgetCard";
import { CheckButton } from "@/components/CheckButton";
import { StatusBadge } from "@/components/StatusBadge";
import { RadioButton } from "@/components/RadioButton";

const BUDGET_SORT_OPTIONS = [
  "Mais recente",
  "Mais antigo",
  "Maior valor",
  "Menor valor",
];

export function Home() {
  const [filter, setFilter] = useState("");
  const [statuses, setStatuses] = useState<BudgetStatus[]>([]);
  const [sort, setSort] = useState<string | null>(null);
  const [isOpenOverlay, setIsOpenOverlay] = useState(false);

  const { navigate } = useNavigation();

  function handleCloseOverlay() {
    setIsOpenOverlay(false);
  }

  function handleResetFilter() {
    setFilter("");
    setSort(null);
    setStatuses([]);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.textGroup}>
          <Text style={styles.title}>Orçamentos</Text>
          <Text style={styles.subtitle}>Você tem 1 item em rascunho</Text>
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
            onChangeText={setFilter}
            value={filter}
          />

          <Button
            icon={{ name: "filter" }}
            isIconRight
            variant={
              filter.trim() || sort || statuses.length > 0
                ? "primary"
                : "secondary"
            }
            onPress={() => setIsOpenOverlay(true)}
          />
        </View>

        <FlatList
          data={budgets}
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
                {BUDGET_STATUS_KEYS.map((item) => (
                  <View key={item}>
                    <CheckButton
                      checked={statuses.includes(BudgetStatus[item])}
                    >
                      <StatusBadge status={BudgetStatus[item]} />
                    </CheckButton>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Ordenação</Text>

              <View style={styles.statusGroup}>
                {BUDGET_SORT_OPTIONS.map((item) => (
                  <View key={item}>
                    <RadioButton
                      label={item}
                      selected={item === sort}
                      onPress={() => setSort(item)}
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
              onPress={handleResetFilter}
            />
            <Button title="Aplicar" icon={{ name: "check" }} />
          </Footer>
        }
      />
    </View>
  );
}
