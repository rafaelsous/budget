import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { Button } from "@/components/Button";

export function Home() {
  const { navigate } = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.textGroup}>
          <Text style={styles.title}>Orçamentos</Text>
          <Text style={styles.subtitle}>Você tem 1 item em rascunho</Text>
        </View>

        <Button
          title="Novo"
          iconLeft={{ name: "plus" }}
          onPress={() => navigate("new")}
        />
      </View>
    </View>
  );
}
