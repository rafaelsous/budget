import { Alert, View } from "react-native";
import { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/native";

import { styles } from "./styles";

import { budgetsStorage, BudgetStorage } from "@/storage/budgetsStorage";

import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Loading } from "@/components/Loading";
import { SectionInfo } from "@/components/SectionInfo";
import { ServiceCard } from "@/components/ServiceCard";
import { StatusBadge } from "@/components/StatusBadge";
import { ScreenWithFooter } from "@/components/ScreenWithFooter";
import { BudgetSummaryCard } from "@/components/BudgetSummaryCard";

export function BudgetDetails() {
  const [budget, setBudget] = useState<BudgetStorage | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { params } = useRoute();
  const { id } = params as { id: string };

  const { findById } = budgetsStorage;

  async function getDetails() {
    try {
      setIsLoading(true);

      const data = await findById(id);

      setBudget(data);
    } catch (error) {
      console.log(error);
      Alert.alert(
        "Orçamento",
        "Não foi possível carregar os detalhes do orçamento."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getDetails();
  }, [id]);

  if (isLoading || !budget) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <Header
        title={`Orçamento #${id}`}
        contentRight={<StatusBadge status={budget.status} />}
      />

      <ScreenWithFooter
        footer={
          <Footer>
            <View style={{ flex: 1, flexDirection: "row", gap: 8 }}>
              <Button icon={{ name: "trash" }} variant="danger" />
              <Button icon={{ name: "copy" }} variant="secondary" />
              <Button icon={{ name: "edit-pen" }} variant="secondary" />
            </View>

            <Button
              title="Compartilhar"
              icon={{ name: "direction-up-right" }}
            />
          </Footer>
        }
      >
        <View style={styles.content}>
          <BudgetSummaryCard data={budget} />

          <SectionInfo
            title="Serviços inclusos"
            icon="note-with-text"
            content={budget.services.map((service) => (
              <ServiceCard key={service.id} data={service} isRead />
            ))}
          />
        </View>
      </ScreenWithFooter>
    </View>
  );
}
