import { Text, View } from "react-native";

import { styles } from "./styles";

import { Header } from "@/components/Header";

export function NewBudget() {
  return (
    <View style={styles.container}>
      <Header title="Orçamento" />

      <Text style={styles.title}>New Budget Screen</Text>
    </View>
  );
}
