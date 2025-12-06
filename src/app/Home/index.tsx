import { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { budgets } from "@/utils/budgetData";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Overlay } from "@/components/Overlay";
import { BudgetCard } from "@/components/BudgetCard";

export function Home() {
  const [filter, setFilter] = useState("");
  const [isOpenOverlay, setIsOpenOverlay] = useState(false);

  const { navigate } = useNavigation();

  function handleCloseOverlay() {
    setIsOpenOverlay(false);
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
          />

          <Button
            icon={{ name: "filter" }}
            isIconRight
            variant={filter.trim() ? "primary" : "secondary"}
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
            <Text>First content</Text>
            <Text>Second content</Text>
            <Text>Third content</Text>
          </>
        }
        footer={
          <Footer>
            <Button title="Resetar filtros" variant="secondary" />
            <Button title="Aplicar" icon={{ name: "check" }} />
          </Footer>
        }
      />
    </View>
  );
}
