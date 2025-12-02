import { Button, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

export function NewBudget() {
  const { goBack } = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Budget Screen</Text>

      <Button title="Back" onPress={goBack} />
    </View>
  );
}
