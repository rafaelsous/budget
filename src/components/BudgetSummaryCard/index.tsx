import { Text, View } from "react-native";

import { styles } from "./styles";

import { Budget } from "@/utils/BudgetCreate";

import { Icon } from "../Icon";
import theme from "@/theme";

type Props = {
  data: Budget;
};

export function BudgetSummaryCard({ data }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Icon name="shop" size={20} color={theme.COLORS.PURPLE_BASE} />
        </View>

        <Text style={styles.title}>{data.title}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.infoGroup}>
          <Text style={styles.label}>Cliente</Text>
          <Text style={styles.value}>{data.customer}</Text>
        </View>

        <View style={styles.dateInfoGroup}>
          <View style={styles.infoGroup}>
            <Text style={styles.label}>Criado em</Text>
            <Text style={styles.value}>
              {data.createdAt.toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.infoGroup}>
            <Text style={styles.label}>Atualizado em</Text>
            <Text style={styles.value}>
              {data.createdAt.toLocaleDateString()}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
