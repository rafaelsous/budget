import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

import { styles } from "./styles";

import { BudgetResponse } from "@/storage/budgetsStorage";

import { numberToCurrency } from "@/utils/numberToCurrency";

import { StatusBadge } from "../StatusBadge";

type Props = {
  data: BudgetResponse;
};

export function BudgetCard({ data }: Readonly<Props>) {
  const { navigate } = useNavigation();

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`Abrir orçamento ${data.title}`}
      onPress={() => navigate("details", { id: data.id })}
    >
      <View style={styles.textGroup}>
        <Text style={styles.title} numberOfLines={2}>
          {data.title}
        </Text>

        <Text style={styles.customer} numberOfLines={1}>
          {data.client}
        </Text>
      </View>

      <View style={styles.currencyGroup}>
        <StatusBadge status={data.status} />

        <Text style={styles.currencySimbol}>
          R${" "}
          <Text style={styles.currencyValue}>
            {numberToCurrency(data.total, true)}
          </Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
}
