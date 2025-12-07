import { View } from "react-native";
import { useRoute } from "@react-navigation/native";

import { styles } from "./styles";

import { budgets } from "@/utils/budgetData";

import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SectionInfo } from "@/components/SectionInfo";
import { ServiceCard } from "@/components/ServiceCard";
import { StatusBadge } from "@/components/StatusBadge";
import { ScreenWithFooter } from "@/components/ScreenWithFooter";
import { BudgetSummaryCard } from "@/components/BudgetSummaryCard";

export function BudgetDetails() {
  const { params } = useRoute();
  const { id } = params as { id: string };

  const budget = budgets[Number(id) - 1];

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
            content={
              <>
                <ServiceCard isRead />
                <ServiceCard isRead />
              </>
            }
          />
        </View>
      </ScreenWithFooter>
    </View>
  );
}
