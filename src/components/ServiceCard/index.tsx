import { Text, TouchableOpacity, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { BudgetService } from "@/storage/budgetsStorage";

import { numberToCurrency } from "@/utils/numberToCurrency";

import { Icon } from "../Icon";

type Props = {
  data: BudgetService;
  isRead?: boolean;
};

export function ServiceCard({ data, isRead = false }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <View style={[styles.group, isRead && { maxWidth: 210 }]}>
        <Text style={styles.title} numberOfLines={1}>
          {data.title}
        </Text>
        <Text style={styles.description} numberOfLines={isRead ? 2 : 1}>
          {data.description}
        </Text>
      </View>

      <View style={styles.group}>
        <Text style={styles.amountGroup}>
          R${" "}
          <Text style={styles.amount}>
            {numberToCurrency(data.price, true)}
          </Text>
        </Text>
        <Text style={styles.quantity}>Qt: {data.quantity}</Text>
      </View>

      {!isRead && (
        <TouchableOpacity activeOpacity={0.7} hitSlop={16}>
          <Icon name="edit-pen" size={20} color={theme.COLORS.PURPLE_BASE} />
        </TouchableOpacity>
      )}
    </View>
  );
}
