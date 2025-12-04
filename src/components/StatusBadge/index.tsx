import { StyleProp, Text, View, ViewStyle } from "react-native";

import { styles as dynamicStyle } from "./styles";

import { BudgetStatus, BudgetStatusDescription } from "@/utils/BudgetStatus";

type Props = {
  status: BudgetStatus;
  containerStyle?: StyleProp<ViewStyle>;
};

export function StatusBadge({ status, containerStyle }: Readonly<Props>) {
  const styles = dynamicStyle(status);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.dot} />
      <Text style={styles.label}>{BudgetStatusDescription[status]}</Text>
    </View>
  );
}
