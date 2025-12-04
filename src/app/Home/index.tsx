import { useState } from "react";
import { Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

import { Input } from "@/components/Input";
import { Button } from "@/components/Button";

export function Home() {
  const [filter, setFilter] = useState("");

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
          icon={{ name: "plus" }}
          onPress={() => navigate("new")}
        />
      </View>

      <View style={styles.filter}>
        <Input
          iconLeft={{ name: "search" }}
          placeholder="Título ou cliente"
          containerStyle={{ flex: 1 }}
          onChangeText={setFilter}
        />

        <Button
          icon={{ name: "filter" }}
          variant={filter.trim() ? "primary" : "secondary"}
        />
      </View>
    </View>
  );
}
