import { Text, View } from "react-native";

import { styles } from "./styles";

import { Header } from "@/components/Header";
import { SectionInfo } from "@/components/SectionInfo";

export function NewBudget() {
  return (
    <View style={styles.container}>
      <Header title="Orçamento" />

      <View style={styles.content}>
        <SectionInfo icon="shop" title="Informações gerais">
          <Text>Título</Text>
          <Text>Título</Text>
        </SectionInfo>

        <SectionInfo icon="tag" title="Status">
          <Text>Título</Text>
          <Text>Título</Text>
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
    </View>
  );
}
