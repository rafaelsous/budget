import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

import { styles } from "./styles";

import { BudgetStorage } from "@/storage/budgetsStorage";

import { numberToCurrency } from "@/utils/numberToCurrency";

import { StatusBadge } from "../StatusBadge";

type Props = {
  data: BudgetStorage;
};

export function BudgetCard({ data }: Readonly<Props>) {
  const { navigate } = useNavigation();

  const value = data.services.reduce((acc, service) => {
    return acc + service.price * service.quantity;
  }, 0);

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
          status={data.status}
          containerStyle={{ position: "relative", top: -8, right: -8 }}
        />

        <Text style={styles.currencySimbol}>
          R${" "}
          <Text style={styles.currencyValue}>
            {numberToCurrency(value, true)}
          </Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
}
