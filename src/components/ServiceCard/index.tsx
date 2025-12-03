import { Text, TouchableOpacity, View } from "react-native";

import { Icon } from "../Icon";
import theme from "@/theme";
import { styles } from "./styles";

export function ServiceCard() {
  return (
    <View style={styles.container}>
      <View style={styles.group}>
        <Text style={styles.title} numberOfLines={1}>
          Design de interfaces
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          Criação de wireframes e protótipos de alta fidelidade
        </Text>
      </View>
      <View style={styles.group}>
        <Text style={styles.amountGroup}>
          R$ <Text style={styles.amount}>3.847,50</Text>
        </Text>
        <Text style={styles.quantity}>Qt: 1</Text>
      </View>

      <TouchableOpacity activeOpacity={0.7} hitSlop={16}>
        <Icon name="edit-pen" size={20} color={theme.COLORS.PURPLE_BASE} />
      </TouchableOpacity>
    </View>
  );
}
