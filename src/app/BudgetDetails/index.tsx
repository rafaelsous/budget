import { Text, View } from "react-native";
import { useRoute } from "@react-navigation/native";

import { styles } from "./styles";

import { Header } from "@/components/Header";

export function BudgetDetails() {
  const { params } = useRoute();
  const { id } = params as { id: string };

  return (
    <View style={styles.container}>
      <Header title={`Orçamento #${id}`} />

      <Text style={styles.title}>Budget Details Screen</Text>
    </View>
  );
}
