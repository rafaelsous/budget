import { Button, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

export function Home() {
  const { navigate } = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>

      <Button title="New Budget" onPress={() => navigate("new")} />

      <Button
        title="Budget Details"
        onPress={() => navigate("details", { id: "123" })}
      />
    </View>
  );
}
