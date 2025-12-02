import { ScrollView, Text, View } from "react-native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";

import { Input } from "@/components/Input";
import { Header } from "@/components/Header";
import { SectionInfo } from "@/components/SectionInfo";
import { StatusBadge } from "@/components/StatusBadge";

export function NewBudget() {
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
            <StatusBadge status={BudgetStatus.DRAFT} />
            <StatusBadge status={BudgetStatus.SENT} />
            <StatusBadge status={BudgetStatus.APPROVED} />
            <StatusBadge status={BudgetStatus.DECLINED} />
          </SectionInfo>

          <SectionInfo icon="note-with-text" title="Serviços inclusos">
            <Text>Título</Text>
            <Text>Título</Text>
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
