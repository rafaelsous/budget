import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { styles } from "./styles";

import { BudgetStatus, BUDGET_STATUS_KEYS } from "@/utils/BudgetStatus";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { RadioButton } from "@/components/RadioButton";
import { SectionInfo } from "@/components/SectionInfo";
import { ServiceCard } from "@/components/ServiceCard";
import { StatusBadge } from "@/components/StatusBadge";

export function NewBudget() {
  const [status, setStatus] = useState(BudgetStatus.DRAFT);

  return (
    <View style={styles.container}>
      <Header title="Orçamento" />

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <SectionInfo icon="shop" title="Informações gerais">
            <Input placeholder="Título" />
            <Input placeholder="Cliente" />
          </SectionInfo>

          <SectionInfo icon="tag" title="Status">
            <View style={styles.statusSection}>
              {BUDGET_STATUS_KEYS.map((item) => (
                <View key={item} style={styles.statusItem}>
                  <RadioButton
                    selected={status === BudgetStatus[item]}
                    onPress={() => setStatus(BudgetStatus[item])}
                  >
                    <StatusBadge status={BudgetStatus[item]} />
                  </RadioButton>
                </View>
              ))}
            </View>
          </SectionInfo>

          <SectionInfo icon="note-with-text" title="Serviços inclusos">
            <ServiceCard />
            <ServiceCard />
            <ServiceCard />

            <Button
              title="Adicionar serviço"
              variant="secondary"
              iconLeft={{ name: "plus" }}
            />
          </SectionInfo>

          <SectionInfo icon="credit-card" title="Investimento">
            <Text>Título</Text>
            <Text>Título</Text>
          </SectionInfo>
        </View>
      </ScrollView>
    </View>
  );
}
