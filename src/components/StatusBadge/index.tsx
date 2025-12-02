import { Text, View } from "react-native";

import { styles as dynamicStyle } from "./styles";

import { BudgetStatus, BudgetStatusDescription } from "@/utils/BudgetStatus";

type Props = {
  status: BudgetStatus;
};

export function StatusBadge({ status }: Readonly<Props>) {
  const styles = dynamicStyle(status);

  return (
    <View style={styles.container}>
      <View style={styles.dot} />
      <Text style={styles.label}>{BudgetStatusDescription[status]}</Text>
    </View>
  );
}
