import { Text, View } from "react-native";

import theme from "@/theme";
import { styles } from "./styles";

import { QuoteDoc } from "@/storage/budgetsStorage";

import { formatDateTime } from "@/utils/formatDateTime";

import { Icon } from "../Icon";

type Props = {
  data: QuoteDoc;
};

export function BudgetSummaryCard({ data }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Icon
            name="shop"
            size={theme.ICON_SIZE.MD}
            color={theme.COLORS.PURPLE_BASE}
          />
        </View>

        <Text style={styles.title}>{data.title}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.infoGroup}>
          <Text style={styles.label}>Cliente</Text>
          <Text style={styles.value}>{data.client}</Text>
        </View>

        <View style={styles.dateInfoGroup}>
          <View style={styles.infoGroup}>
            <Text style={styles.label}>Criado em</Text>
            <Text style={styles.value}>
              {formatDateTime(data.createdAt, "date")}
            </Text>
          </View>

          <View style={styles.infoGroup}>
            <Text style={styles.label}>Atualizado em</Text>
            <Text style={styles.value}>
              {formatDateTime(data.updatedAt, "date")}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
