import { Button, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { styles } from "./styles";

export function BudgetDetails() {
  const { goBack } = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Budget Details Screen</Text>

      <Button title="Back" onPress={goBack} />
    </View>
  );
}
