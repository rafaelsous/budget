import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

import { styles } from "./styles";

import { BudgetStatus } from "@/utils/BudgetStatus";

import { StatusBadge } from "../StatusBadge";

export type BudgetProps = {
  id: string;
  title: string;
  customer: string;
  value: string;
  status: keyof typeof BudgetStatus;
};

type Props = {
  data: BudgetProps;
};

export function BudgetCard({ data }: Readonly<Props>) {
  const { navigate } = useNavigation();

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={() => navigate("details", { id: data.id })}
    >
      <View style={styles.textGroup}>
        <Text style={styles.title} numberOfLines={2}>
          {data.title}
        </Text>

        <Text style={styles.customer} numberOfLines={1}>
          {data.customer}
        </Text>
      </View>

      <View style={styles.currencyGroup}>
        <StatusBadge
          status={BudgetStatus[data.status]}
          containerStyle={{ position: "relative", top: -8, right: -8 }}
        />

        <Text style={styles.currencySimbol}>
          R$ <Text style={styles.currencyValue}>{data.value}</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
}
